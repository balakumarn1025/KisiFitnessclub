import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PlansGrid } from "@/components/membership/PlansGrid";

export function MembershipPreview() {
  return (
    <Section className="border-t border-border">
      <SectionHeading
        eyebrow="Membership"
        title="Invest In Yourself"
        description="Premium coaching, world-class facilities, and a community that holds you to your word — at every price tier."
      />
      <div className="mt-14">
        <PlansGrid />
      </div>
    </Section>
  );
}