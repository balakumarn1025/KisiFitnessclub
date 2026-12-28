import { Container } from "./Container";

const paddings = {
  sm: "py-12 lg:py-16",
  md: "py-16 lg:py-24",
  lg: "py-20 lg:py-28",
};

export function Section({
  children,
  id,
  className = "",
  containerClassName = "",
  size = "md",
  containerSize = "default",
}) {
  return (
    <section id={id} className={`${paddings[size]} ${className}`}>
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}