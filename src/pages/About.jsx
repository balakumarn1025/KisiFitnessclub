import { Link } from "react-router-dom";
import {
  Award,
  Users,
  Target,
  Zap,
  CheckCircle2,
  Dumbbell,
  Clock,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { siteConfig } from "@/config/site";
import { businessStats } from "@/config/businessStats";

const highlightCards = [
  {
    icon: Award,
    title: "EXPERT TRAINERS",
    description: "Certified professionals dedicated to your success",
  },
  {
    icon: Users,
    title: "SUPPORTIVE COMMUNITY",
    description: "Train alongside motivated individuals",
  },
  {
    icon: Target,
    title: "PERSONALIZED PLANS",
    description: "Workouts tailored to your goals and level",
  },
  {
    icon: Zap,
    title: "MODERN FACILITY",
    description: "State-of-the-art equipment for peak performance",
  },
];

const facilities = [
  {
    icon: Dumbbell,
    title: "Free Weights Floor",
    desc: "Heavy-duty racks, platforms, and dumbbells up to 100 kg.",
  },
  {
    icon: Target,
    title: "Functional Zone",
    desc: "Dedicated turf area for CrossFit, HIIT, and mobility work.",
  },
  {
    icon: ShieldCheck,
    title: "Recovery & Cardio",
    desc: "Modern cardio machines, stretching area, and recovery space.",
  },
  {
    icon: Clock,
    title: "Long Opening Hours",
    desc: siteConfig.contact.hoursWeekday + " | " + siteConfig.contact.hoursSunday,
  },
];

const whyPoints = [
  "Certified coaches who track your progress every month",
  "Clean, air-conditioned and well-maintained training floor",
  "Personalized diet and workout guidance",
  "Friendly, non-judgmental environment for beginners & pros",
];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#080808] pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute left-0 top-1/4 h-[500px] w-[500px] rounded-full bg-brand/15 blur-[140px]" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-red-900/20 blur-[130px]" />

        <Container className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <ScrollReveal className="lg:col-span-6">
              <div className="relative mx-auto max-w-xl">
                <div className="absolute -inset-3 rounded-3xl bg-brand/20 blur-2xl" />
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=85"
                    alt="Athlete training at KISIFIT"
                    className="aspect-[4/4.2] w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                </div>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-6">
              <ScrollReveal>
                <h1 className="font-display text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
                  YOUR FITNESS JOURNEY STARTS HERE
                </h1>

                <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
                  At <strong className="font-bold text-white">KISIFIT</strong>, we
                  believe that transformation begins with the first step. Located
                  in the heart of Valasaravakkam, Chennai, we have been
                  sculpting champions since day one.
                </p>

                <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Our state-of-the-art facility combines modern equipment with
                  expert guidance to help you achieve the body and confidence
                  you have always dreamed of. Whether you are a beginner or
                  a seasoned athlete, we have the tools and trainers to push you
                  further.
                </p>
              </ScrollReveal>

              <div className="mt-9 grid gap-4 sm:grid-cols-2">
                {highlightCards.map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <ScrollReveal key={card.title} delay={idx * 0.08}>
                      <div className="flex h-full flex-col rounded-xl border border-white/10 bg-[#111111] p-5 transition-colors hover:border-brand/50">
                        <Icon className="size-6 text-brand" />
                        <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-wide text-white">
                          {card.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                          {card.description}
                        </p>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-white/10 bg-[#0d0d0d] py-12">
        <Container>
          <div className="grid grid-cols-2 gap-6 text-center sm:grid-cols-4">
            {Object.values(businessStats).map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-4xl font-black tracking-tight text-brand sm:text-5xl">
                  {stat.value}{stat.suffix}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          <ScrollReveal>
            <div className="h-full rounded-2xl border border-white/10 bg-[#111111] p-8">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
                Our Mission
              </p>
              <h3 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide text-white">
                Built For Real Results
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                To give every person who walks through our doors the coaching,
                equipment, and community they need to become the strongest
                version of themselves with zero shortcuts and zero judgement.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="h-full rounded-2xl border border-white/10 bg-[#111111] p-8">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
                Our Vision
              </p>
              <h3 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide text-white">
                Chennai&apos;s #1 Fitness Hub
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                To be Valasaravakkam and Chennai&apos;s most trusted fitness
                destination where beginners become athletes and champions
                inspire the next generation.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </Section>

      <Section className="border-t border-white/10 bg-[#0b0b0b]">
        <SectionHeading
          eyebrow="What We Offer"
          title="World-Class Facilities"
          description="Everything you need under one roof to train, recover, and grow."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((f, i) => {
            const Icon = f.icon;
            return (
              <ScrollReveal key={f.title} delay={i * 0.08}>
                <div className="h-full rounded-xl border border-white/10 bg-[#111111] p-6 transition-colors hover:border-brand/50">
                  <div className="grid size-11 place-items-center rounded-lg bg-brand/10 text-brand">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-white">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {f.desc}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </Section>

      <Section className="border-t border-white/10">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-2xl border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85"
                alt="KISIFIT gym floor"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand">
              Why Choose Us
            </span>
            <h2 className="mt-3 font-display text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
              More Than Just A Gym
            </h2>
            <ul className="mt-6 space-y-3.5">
              {whyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-zinc-300 sm:text-base">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/membership"
                className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-xs font-bold uppercase tracking-widest text-white shadow-[0_0_25px_rgba(229,9,20,0.6)] transition hover:bg-brand-light"
              >
                View Pricing <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-cyan-400 px-6 py-3 text-xs font-bold uppercase tracking-widest text-cyan-400 transition hover:bg-cyan-400 hover:text-black"
              >
                Book Free Trial
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </Section>
    </>
  );
}
