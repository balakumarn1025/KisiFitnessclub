import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/shared/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { siteConfig } from "@/config/site";

function WhatsAppIcon({ className = "size-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export default function Contact() {
  const waUrl = `https://wa.me/${siteConfig.contact.whatsapp.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
    "Hi KISIFIT! I would like to know more about your memberships."
  )}`;

  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Talk Training"
        description="Book a free trial, ask about memberships, or just say hello. We respond within 24 hours."
        image="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=2400&q=85"
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <h2 className="font-display text-3xl tracking-wide">Send Us A Message</h2>
              <p className="mt-2 text-sm text-muted">
                Fill in the form and our team will reach out. Every message gets a
                real human reply — usually within a few hours.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <ContactInfo />

            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center justify-center gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-4 text-sm font-semibold text-emerald-400 transition-colors hover:bg-emerald-500 hover:text-white"
            >
              <WhatsAppIcon className="size-5" />
              Chat On WhatsApp
            </a>
          </div>
        </div>
      </Section>

      <section className="border-t border-border">
        <div className="relative aspect-[21/9] w-full overflow-hidden grayscale-[40%]">
          <iframe
            title="KISIFIT Location"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              siteConfig.contact.address
            )}&output=embed`}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}