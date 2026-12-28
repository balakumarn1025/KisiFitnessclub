const {createHash} = require("node:crypto");
const {initializeApp} = require("firebase-admin/app");
const {getFirestore, Timestamp} = require("firebase-admin/firestore");
const {setGlobalOptions} = require("firebase-functions");
const {onRequest} = require("firebase-functions/v2/https");
const {defineSecret} = require("firebase-functions/params");
const logger = require("firebase-functions/logger");
const twilio = require("twilio");

initializeApp();
const db = getFirestore();

setGlobalOptions({maxInstances: 3});

const accountSid = defineSecret("TWILIO_ACCOUNT_SID");
const authToken = defineSecret("TWILIO_AUTH_TOKEN");
const fromNumber = defineSecret("TWILIO_FROM_NUMBER");
const toNumber = defineSecret("TWILIO_TO_NUMBER");

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_SMS_PER_IP = 4;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function reserveSmsSlot(ipAddress) {
  const ipHash = createHash("sha256").update(ipAddress).digest("hex");
  const limitRef = db.collection("twilioSmsLimits").doc(ipHash);
  const now = Timestamp.now();

  return db.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(limitRef);
    const windowStart = snapshot.get("windowStart");
    const currentCount = snapshot.get("count") || 0;
    const inWindow = windowStart &&
      now.toMillis() - windowStart.toMillis() < RATE_LIMIT_WINDOW_MS;

    if (inWindow && currentCount >= MAX_SMS_PER_IP) {
      return false;
    }

    transaction.set(limitRef, {
      count: inWindow ? currentCount + 1 : 1,
      windowStart: inWindow ? windowStart : now,
      expiresAt: Timestamp.fromMillis(
          now.toMillis() + RATE_LIMIT_WINDOW_MS * 2,
      ),
    });
    return true;
  });
}

function normalizedField(value) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

exports.sendEnquirySms = onRequest({
  cors: true,
  timeoutSeconds: 30,
  secrets: [accountSid, authToken, fromNumber, toNumber],
}, async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({success: false, error: "Method not allowed."});
    return;
  }

  const payload = req.body && typeof req.body === "object" ? req.body : {};
  const customerName = normalizedField(payload.name);
  const email = normalizedField(payload.email);
  const phone = normalizedField(payload.phone);
  const plan = normalizedField(payload.plan) || "General Enquiry";
  const message = normalizedField(payload.message);

  if (
    !customerName || customerName.length > 100 ||
    !emailPattern.test(email) || email.length > 254 ||
    phone.replace(/\D/g, "").length < 10 || phone.length > 30 ||
    plan.length > 100 || !message || message.length > 500
  ) {
    res.status(400).json({success: false, error: "Invalid enquiry details."});
    return;
  }

  try {
    const ipAddress = req.ip || "unknown";
    if (!await reserveSmsSlot(ipAddress)) {
      res.status(429).json({
        success: false,
        error: "Too many enquiries. Please try again later.",
      });
      return;
    }

    const client = twilio(accountSid.value(), authToken.value());
    const sms = [
      "New KISIFIT enquiry",
      `Name: ${customerName}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Plan: ${plan}`,
      `Message: ${message}`,
    ].join("\n");

    const result = await client.messages.create({
      body: sms,
      from: fromNumber.value(),
      to: toNumber.value(),
    });

    logger.info("Enquiry SMS sent", {messageSid: result.sid});
    res.status(200).json({success: true});
  } catch (error) {
    logger.error("Could not send enquiry SMS", {code: error.code});
    res.status(502).json({
      success: false,
      error: "SMS notification could not be sent.",
    });
  }
});
