import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/shared/Section";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { TrainerCard } from "@/components/trainers/TrainerCard";
import { trainers } from "@/config/trainers";

export default function Trainers() {
  return (
    <>
      <PageHero
        eyebrow="The Coaching Team"
        title="Meet Your Coaches"
        description="Certified, competitive, and obsessed with your progress."
        image="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=2400&q=85"
      />

      <Section>
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainers.map((trainer, i) => (
            <ScrollReveal key={trainer.id} delay={i * 0.06}>
              <TrainerCard trainer={trainer} />
            </ScrollReveal>
          ))}
        </div>
      </Section>
    </>
  );
}