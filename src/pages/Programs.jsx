import { Check } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { programs } from "@/config/programs";

const whatYouGet = [
  "Personalized programming",
  "Form correction on every lift",
  "Monthly progress assessments",
  "Nutrition guidance",
  "Recovery protocols",
  "Access to all group classes",
];

export default function Programs() {
  return (
    <>
      <PageHero
        eyebrow="Training Programs"
        title="Six Paths. One Goal."
        description="Whether you want to lift heavy, sprint fast, or build muscle — we have a structured program for you."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2400&q=85"
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          {programs.map((program, i) => (
            <ScrollReveal key={program.id} delay={i * 0.06}>
              <div className="group overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-brand/50">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent" />
                  <div className="absolute left-5 top-5 flex gap-2">
                    <Badge>{program.level}</Badge>
                    <Badge tone="neutral">{program.duration}</Badge>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="font-display text-3xl tracking-wide">
                    {program.name}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">
                    {program.description}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {whatYouGet.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-muted"
                      >
                        <Check className="size-4 shrink-0 text-brand" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <Button href="/membership" size="sm" showArrow>
                      Join This Program
                    </Button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border bg-background-secondary">
        <SectionHeading
          eyebrow="Every Program Includes"
          title="What You Get"
          description="No matter which program you choose, these benefits come standard."
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whatYouGet.map((item, i) => (
            <ScrollReveal key={item} delay={i * 0.05}>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-5 py-4">
                <div className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Check className="size-4" />
                </div>
                <span className="text-sm font-medium">{item}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>
    </>
  );
}