import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/shared/Button";
import { TrainerCard } from "@/components/trainers/TrainerCard";
import { trainers } from "@/config/trainers";

export function FeaturedTrainers() {
  const featured = trainers.slice(0, 3);
  return (
    <Section>
      <SectionHeading
        eyebrow="Our Coaches"
        title="Train With The Best"
        description="Every KISIFIT coach is certified, experienced, and focused on your progress."
      />
      <div className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((trainer, i) => (
          <ScrollReveal key={trainer.id} delay={i * 0.1}>
            <TrainerCard trainer={trainer} />
          </ScrollReveal>
        ))}
      </div>
      <div className="mt-14 flex justify-center">
        <Button href="/trainers" variant="secondary" size="md" showArrow>
          Meet All Trainers
        </Button>
      </div>
    </Section>
  );
}