import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PlansGrid } from "@/components/membership/PlansGrid";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Check } from "lucide-react";

const benefits = [
  "Access to all gym equipment and facilities",
  "Group classes and personal guidance",
  "Locker and shower facility",
  "Progress tracking and fitness assessment",
  "Flexible membership options",
  "Member-only events and workshops",
];

const faqs = [
  {
    q: "Can I switch plans later?",
    a: "Yes, you can upgrade or switch your plan at any time by contacting the front desk.",
  },
  {
    q: "Is there a joining fee?",
    a: "No joining fee. The listed price is the final price.",
  },
  {
    q: "Do you offer a free trial?",
    a: "Yes — book a free trial session by calling 099624 44002 or using the contact page.",
  },
];

export default function Membership() {
  return (
    <>
      <PageHero
        eyebrow="Membership Plans"
        title="Choose Your Plan"
        description="Flexible memberships built for every level of commitment."
        image="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=2400&q=85"
      />

      <Section>
        <PlansGrid />
      </Section>

      <Section className="border-t border-white/10 bg-[#0b0b0b]">
        <SectionHeading
          eyebrow="Included In Every Plan"
          title="Membership Benefits"
          description="Every plan gives you full access to the facility."
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {benefits.map((b, i) => (
            <ScrollReveal key={b} delay={i * 0.04}>
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#111111] px-5 py-4">
                <div className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Check className="size-4" />
                </div>
                <span className="text-sm text-zinc-200">{b}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <Section className="border-t border-white/10">
        <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
        <div className="mx-auto mt-12 grid max-w-3xl gap-4">
          {faqs.map((f, i) => (
            <ScrollReveal key={f.q} delay={i * 0.05}>
              <details className="group rounded-xl border border-white/10 bg-[#111111] p-5 open:border-brand/50">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white">
                  {f.q}
                  <span className="text-brand transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{f.a}</p>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </Section>
    </>
  );
}