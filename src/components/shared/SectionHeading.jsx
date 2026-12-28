export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  children,
}) {
  const isCenter = align === "center";
  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter ? "items-center text-center" : "items-start text-left"
      }`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
          <span className="h-px w-8 bg-brand" />
          {eyebrow}
          {isCenter && <span className="h-px w-8 bg-brand" />}
        </span>
      )}
      <h2 className="font-display text-4xl leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p
          className={`max-w-2xl text-base text-muted sm:text-lg ${
            isCenter ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
      {children}
    </div>
  );
}