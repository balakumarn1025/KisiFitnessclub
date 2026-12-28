import { Star, Quote } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { testimonials } from "@/config/testimonials";

function initials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Testimonials() {
  return (
    <Section className="border-t border-border bg-background-secondary">
      <SectionHeading
        eyebrow="Member Stories"
        title="Real People. Real Results."
        description="Our members do not just train here — they transform here. These are a few of their stories."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <ScrollReveal key={t.id} delay={i * 0.06}>
            <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-brand/40">
              <Quote className="size-8 text-brand/40" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                "{t.quote}"
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <div className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold tracking-wider text-white">
                  {initials(t.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{t.name}</p>
                  <p className="truncate text-xs text-muted">{t.role}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="size-3 fill-brand text-brand" />
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}