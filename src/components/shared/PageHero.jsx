import { Container } from "./Container";

export function PageHero({ eyebrow, title, description, image }) {
  return (
    <section className="relative isolate flex min-h-[26rem] items-center overflow-hidden border-b border-border pt-20 sm:min-h-[30rem]">
      <div aria-hidden="true" className="absolute inset-0">
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-background/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-background/30" />
      </div>

      <Container className="relative z-10 py-16">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
              <span className="h-px w-8 bg-brand" />
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-5xl leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
