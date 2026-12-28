import { Container } from "@/components/shared/Container";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { businessStats } from "@/config/businessStats";

const stats = Object.values(businessStats);

export function StatsBand() {
  return (
    <section className="border-y border-border bg-background-secondary py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center sm:border-l sm:border-border sm:first:border-l-0"
            >
              <div className="font-display text-5xl tracking-tight text-brand sm:text-6xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-3 text-xs font-medium uppercase tracking-widest text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}