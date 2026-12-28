import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { businessStats } from "@/config/businessStats";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden border-t border-border bg-brand py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-15">
        <div className="absolute -left-20 top-0 size-96 rounded-full bg-white blur-3xl" />
        <div className="absolute -right-20 bottom-0 size-96 rounded-full bg-black blur-3xl" />
      </div>
      <Container className="relative z-10">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-5xl leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl">
              Your Transformation
              <br />
              Starts Today
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
              Join {businessStats.members.value}{businessStats.members.suffix} members who chose to stop waiting and start training.
              Your first session is on us.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href="/contact"
                size="lg"
                className="bg-black text-white shadow-2xl shadow-black/30 hover:bg-background-secondary"
                showArrow
              >
                Book A Free Trial
              </Button>
              <Button
                href="/membership"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-brand"
              >
                View Memberships
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}