
/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Send, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { Input, Textarea } from "@/components/shared/Input";
import { Button } from "@/components/shared/Button";
import { membershipPlans } from "@/config/membershipPlans";
import { siteConfig } from "@/config/site";
import { firebaseConfig } from "@/lib/firebase";
import { createEnquiry } from "@/service/enquiryService";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FALLBACK_WEB3FORMS_KEY = "PASTE_YOUR_KEY_HERE";
const SMS_FUNCTION_URL =
  import.meta.env.VITE_TWILIO_SMS_FUNCTION_URL ||
  `https://us-central1-${firebaseConfig.projectId}.cloudfunctions.net/sendEnquirySms`;

export function ContactForm() {
  const [params] = useSearchParams();
  const preselectedPlan = params.get("plan");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    plan: preselectedPlan || "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (preselectedPlan) setForm((f) => ({ ...f, plan: preselectedPlan }));
  }, [preselectedPlan]);

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!emailRe.test(form.email)) next.email = "Please enter a valid email.";
    if (!form.phone.trim()) next.phone = "Please enter your phone number.";
    else if (form.phone.replace(/\D/g, "").length < 10)
      next.phone = "Enter a valid 10-digit phone number.";
    if (!form.message.trim()) next.message = "Please tell us how we can help.";
    return next;
  };

  const planLabel = (planId) => {
    const plan = membershipPlans.find((item) => item.id === planId);
    return plan ? `${plan.name} (${plan.priceDisplay})` : "General Enquiry";
  };

  const getWhatsAppLink = () => {
    const text = [
      "New KISIFIT Customer Enquiry",
      `Customer: ${form.name || "—"}`,
      `Phone: ${form.phone || "—"}`,
      `Email: ${form.email || "—"}`,
      `Interested Plan: ${planLabel(form.plan)}`,
      `Message: ${form.message || "—"}`,
    ].join("\n");
    return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    let delivered = false;
    let stored = false;

    try {
      await createEnquiry(form);
      stored = true;
    } catch (err) {
      console.warn("[ContactForm] Firestore save failed:", err?.message);
    }

    try {
      const response = await fetch(SMS_FUNCTION_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          plan: planLabel(form.plan),
          message: form.message,
        }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        delivered = true;
      } else {
        console.warn("[ContactForm] SMS notification rejected:", data.error);
      }
    } catch (err) {
      console.warn("[ContactForm] SMS notification failed:", err);
    }

    try {
      const accessKey =
        import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || FALLBACK_WEB3FORMS_KEY;
      if (accessKey && accessKey !== "PASTE_YOUR_KEY_HERE") {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `New KISIFIT Enquiry from ${form.name}`,
            from_name: "KISIFIT Website",
            name: form.name,
            email: form.email,
            phone: form.phone,
            plan: planLabel(form.plan),
            message: form.message,
          }),
        });
        const data = await response.json();
        if (response.ok && data.success) {
          delivered = true;
        } else {
          console.warn("[ContactForm] Email notification rejected:", data);
        }
      }
    } catch (err) {
      console.warn("[ContactForm] Email notification failed:", err);
    }

    setSubmitting(false);
    if (delivered) {
      setSubmitted(true);
    } else {
      setServerError(
        stored
          ? `Your enquiry was saved, but the owner could not be notified. Please try WhatsApp or call ${siteConfig.contact.phone}.`
          : `Could not send your enquiry. Please try WhatsApp or call ${siteConfig.contact.phone}.`
      );
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-8 text-center">
        <CheckCircle2 className="mx-auto size-12 text-emerald-400" />
        <h3 className="mt-4 font-display text-2xl tracking-wide text-white">
          Message Sent to Owner
        </h3>
        <p className="mt-2 text-sm text-zinc-400">
          Thank you, {form.name.split(" ")[0]}. Our team will contact you at{" "}
          {form.phone || form.email}.
        </p>

        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-emerald-500 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-600"
        >
          <MessageCircle className="size-4" /> Also Send on WhatsApp
        </a>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setForm({ name: "", email: "", phone: "", plan: "", message: "" });
            }}
            className="text-xs font-semibold uppercase tracking-wider text-brand hover:text-brand-light"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      {serverError && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {serverError}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Name"
          id="name"
          value={form.name}
          onChange={update("name")}
          placeholder="Your full name"
          error={errors.name}
        />
        <Input
          label="Email"
          id="email"
          type="email"
          value={form.email}
          onChange={update("email")}
          placeholder="you@example.com"
          error={errors.email}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Phone"
          id="phone"
          type="tel"
          value={form.phone}
          onChange={update("phone")}
          placeholder="+91 98765 43210"
          error={errors.phone}
        />
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="plan"
            className="text-xs font-semibold uppercase tracking-wider text-muted"
          >
            Interested In
          </label>
          <select
            id="plan"
            value={form.plan}
            onChange={update("plan")}
            className="h-11 rounded-button border border-border bg-surface px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-brand/60"
          >
            <option value="">General enquiry</option>
            {membershipPlans.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.name} plan — {plan.priceDisplay}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Textarea
        label="Message"
        id="message"
        value={form.message}
        onChange={update("message")}
        placeholder="Tell us about your fitness goals, preferred timing, or questions..."
        error={errors.message}
      />

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" size="lg" disabled={submitting} showArrow>
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Sending...
            </>
          ) : (
            <>
              <Send className="size-4" /> Send Enquiry to Owner
            </>
          )}
        </Button>

        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-button border border-emerald-500/50 bg-emerald-500/10 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-emerald-400 transition hover:bg-emerald-500 hover:text-white"
        >
          <MessageCircle className="size-4" /> Send via WhatsApp
        </a>
      </div>
    </form>
  );
}
