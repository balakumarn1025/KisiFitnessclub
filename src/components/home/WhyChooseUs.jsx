import { Dumbbell, Target, Trophy, Users } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";

const reasons = [
  {
    icon: Target,
    title: "Training With A Clear Plan",
    description:
      "Structured programs and regular progress checks keep every session focused on your goals.",
  },
  {
    icon: Users,
    title: "Coaches Who Know You",
    description:
      "Our certified team gives practical guidance, helps you train safely, and celebrates your progress.",
  },
  {
    icon: Dumbbell,
    title: "Room To Do Your Best",
    description:
      "Train with quality equipment, dedicated workout spaces, and facilities built for all fitness levels.",
  },
  {
    icon: Trophy,
    title: "A Community That Lifts You Up",
    description:
      "Find encouragement, accountability, and a welcoming team ready to help you stay consistent.",
  },
];

export function WhyChooseUs() {
  return (
    <Section className="bg-background-secondary">
      <SectionHeading
        eyebrow="Why KISIFIT"
        title="More Than A Place To Train"
        description="The right coaching, tools, and community make it easier to keep showing up and moving forward."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map(({ icon: Icon, title, description }, index) => (
          <ScrollReveal key={title} delay={index * 0.06}>
            <article className="h-full rounded-2xl border border-border bg-surface p-6">
              <div className="grid size-11 place-items-center rounded-xl bg-brand/10 text-brand">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-xl tracking-wide">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {description}
              </p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}