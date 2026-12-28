import { Link } from "react-router-dom";
import { Home, Dumbbell } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden py-20">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2400&q=85"
          alt=""
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      </div>

      <Container className="relative z-10 text-center">
        <p className="font-display text-[8rem] leading-none tracking-tight text-brand/30 sm:text-[12rem]">
          404
        </p>

        <h1 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
          Lost Your Way?
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
          This page skipped leg day and disappeared. Let's get you back to your
          workout.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg" showArrow>
            <Home className="size-4" />
            Back Home
          </Button>
          <Button href="/programs" variant="secondary" size="lg">
            <Dumbbell className="size-4" />
            Browse Programs
          </Button>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[11px] font-semibold uppercase tracking-widest text-muted">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="transition-colors hover:text-brand"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}