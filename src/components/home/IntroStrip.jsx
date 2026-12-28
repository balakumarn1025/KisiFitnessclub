import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";
import { businessStats } from "@/config/businessStats";

export function IntroStrip() {
  return (
    <section className="relative overflow-hidden bg-background py-20 lg:py-28">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center lg:gap-20">
          <ScrollReveal>
            <div className="relative">
              <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-brand/20 via-transparent to-transparent blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-border">
                <img
                  src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=85"
                  alt="Athletes training on the KISIFIT gym floor"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-2 rounded-2xl border border-border bg-surface p-6 shadow-2xl sm:-bottom-8 sm:-right-8">
                <div className="font-display text-4xl leading-none tracking-tight text-brand">
                  {businessStats.yearsExperience.value}
                  {businessStats.yearsExperience.suffix}
                </div>
                <div className="mt-2 text-xs font-semibold uppercase tracking-widest text-muted">
                  {businessStats.yearsExperience.label}
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div>
              <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
                <span className="h-px w-8 bg-brand" />
                Welcome to KISIFIT
              </span>

              <h2 className="mt-5 font-display text-4xl leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
                Built For Those Who
                <br />
                <span className="text-brand">Never Settle</span>
              </h2>

              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
                KISIFIT is not just a place to work out. It is a breeding ground
                for champions. Every rack, every platform, every treadmill was
                chosen to help you push past what you thought was possible.
              </p>

              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                From your first session to your hundredth, you get access to elite
                coaches, evidence-based programming, and a community that refuses
                to let you settle for average.
              </p>

              <div className="mt-8">
                <Button href="/about" variant="secondary" size="md" showArrow>
                  Discover Our Story
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}