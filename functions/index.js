const { onRequest } = require("firebase-functions/v2/https");
const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const twilio = require("twilio");

initializeApp();
const db = getFirestore();

function formatOwnerMessage(data) {
  return [
    "New KISIFIT Customer Enquiry",
    "",
    "Customer: " + (data.name || "Unknown"),
    "Phone: " + (data.phone || "-"),
    "Email: " + (data.email || "-"),
    "Interested Plan: " + (data.plan || "General Enquiry"),
    "Message: " + (data.message || ""),
    "",
    "Please contact this customer.",
  ].join("\n");
}

async function sendWhatsApp(to, body) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME || "";
  if (!token || !phoneId) throw new Error("WhatsApp env not configured");

  const url = "https://graph.facebook.com/v19.0/" + phoneId + "/messages";
  const payload = templateName
    ? {
        messaging_product: "whatsapp",
        to,
        type: "template",
        template: {
          name: templateName,
          language: { code: "en_US" },
          components: [{ type: "body", parameters: [{ type: "text", text: body }] }],
        },
      }
    : {
        messaging_product: "whatsapp",
        to,
        type: "text",
        text: { body },
      };

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error?.message || "WhatsApp error");
  return json.messages?.[0]?.id || "ok";
}

async function sendSms(to, body) {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_FROM_NUMBER;
  if (!sid || !token || !from) throw new Error("Twilio env not configured");
  const client = twilio(sid, token);
  const msg = await client.messages.create({ to, from, body });
  return msg.sid;
}

exports.sendEnquirySms = onRequest(async (req, res) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    res.status(204).send("");
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ success: false, error: "Method not allowed" });
    return;
  }

  const body = req.body || {};
  if (!body.name || !body.message) {
    res.status(400).json({ success: false, error: "Name and message required" });
    return;
  }

  const text = formatOwnerMessage(body);
  const ownerPhone = process.env.OWNER_PHONE;
  const ownerWhatsApp = process.env.OWNER_WHATSAPP || "919962444002";
  const results = {};
  let anySuccess = false;

  try {
    if (ownerWhatsApp) {
      results.whatsapp = { success: true, id: await sendWhatsApp(ownerWhatsApp, text) };
      anySuccess = true;
    }
  } catch (err) {
    results.whatsapp = { success: false, error: err.message };
  }

  try {
    if (ownerPhone) {
      results.sms = { success: true, id: await sendSms(ownerPhone, text) };
      anySuccess = true;
    }
  } catch (err) {
    results.sms = { success: false, error: err.message };
  }

  res.status(anySuccess ? 200 : 502).json({
    success: anySuccess,
    results,
    error: anySuccess ? undefined : "Failed to send WhatsApp/SMS",
  });
});

exports.onEnquiryCreated = onDocumentCreated("enquiries/{id}", async (event) => {
  const snap = event.data;
  if (!snap) return;
  const data = snap.data() || {};
  if (data.notificationsProcessed === true) return;

  const text = formatOwnerMessage(data);
  const ownerPhone = process.env.OWNER_PHONE;
  const ownerWhatsApp = process.env.OWNER_WHATSAPP || "919962444002";
  const status = {};

  try {
    if (ownerWhatsApp) {
      await sendWhatsApp(ownerWhatsApp, text);
      status.whatsapp = { status: "sent", at: new Date().toISOString() };
    }
  } catch (err) {
    status.whatsapp = { status: "failed", error: err.message };
  }

  try {
    if (ownerPhone) {
      await sendSms(ownerPhone, text);
      status.sms = { status: "sent", at: new Date().toISOString() };
    }
  } catch (err) {
    status.sms = { status: "failed", error: err.message };
  }

  await snap.ref.update({
    notificationStatus: status,
    notificationsProcessed: true,
    lastNotificationAttemptAt: FieldValue.serverTimestamp(),
  });
});
