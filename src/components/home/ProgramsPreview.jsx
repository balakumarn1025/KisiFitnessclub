import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Button } from "@/components/shared/Button";
import { programs } from "@/config/programs";

export function ProgramsPreview() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Our Programs"
        title="Find Your Path to Power"
        description="Six elite training programs designed to push your body beyond its limits. Every session is coached, structured, and progressive."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {programs.map((program, index) => (
          <ScrollReveal key={program.id} delay={index * 0.06}>
            <Link
              to="/programs"
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-border transition-colors duration-300 hover:border-brand/60"
            >
              <img
                src={program.image}
                alt={program.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand">
                  {program.level}
                </span>
                <h3 className="mt-2 font-display text-2xl tracking-wide sm:text-3xl">
                  {program.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                  {program.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                    {program.duration}
                  </span>
                  <span className="grid size-9 place-items-center rounded-full border border-white/20 text-white transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <Button href="/programs" variant="secondary" size="md" showArrow>
          View All Programs
        </Button>
      </div>
    </Section>
  );
}