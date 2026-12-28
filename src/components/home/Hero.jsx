import { useRef } from "react";
import { Play, Star, ArrowDown } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { businessStats } from "@/config/businessStats";

const stats = Object.values(businessStats);

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden bg-[#080808]"
    >
      <motion.div style={{ y, opacity }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2400&q=85"
          alt="Athlete training in a premium gym"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
      </motion.div>
      <div className="pointer-events-none absolute -left-40 top-1/4 size-[28rem] rounded-full bg-brand/15 blur-[140px]" />

      <Container className="relative z-10 flex min-h-screen flex-col justify-center pt-24 pb-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand"
          >
            <Star className="size-3 fill-brand" />
            <span>Rated #1 Premium Gym</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="mt-6 font-display text-6xl font-black uppercase leading-[0.9] tracking-tight text-white sm:text-7xl md:text-8xl lg:text-9xl"
          >
            Forge Your
            <br />
            <span className="text-brand">Strongest</span> Self
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            Train with elite coaches, world-class equipment, and a community that
            pushes you beyond limits. This is not just a gym. It is your
            transformation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Button href="/membership" size="lg" showArrow>
              Start Your Journey
            </Button>
            <Button href="/programs" variant="outline" size="lg">
              <Play className="size-4 fill-current" />
              Explore Programs
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:mt-24 sm:grid-cols-4 sm:gap-8"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-4xl tracking-tight sm:text-5xl">
                {stat.value}{stat.suffix}
              </div>
              <div className="mt-1 text-xs font-medium uppercase tracking-widest text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="grid size-10 place-items-center rounded-full border border-white/20 text-muted"
          >
            <ArrowDown className="size-4" />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}