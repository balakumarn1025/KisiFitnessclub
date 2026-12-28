import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

const images = [
  { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80", alt: "Main gym floor" },
  { src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80", alt: "Free weights area" },
  { src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=800&q=80", alt: "Training session" },
  { src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80", alt: "Strength equipment" },
  { src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80", alt: "Cardio zone" },
  { src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80", alt: "Personal training" },
];

export function GalleryPreview() {
  return (
    <Section className="border-t border-border">
      <SectionHeading
        eyebrow="Inside KISIFIT"
        title="A Space Built For Champions"
        description="Every rack, every platform, every detail — designed to help you train at your best."
      />
      <div className="mt-14">
        <GalleryGrid images={images} columns={3} />
      </div>
      <div className="mt-12 flex justify-center">
        <Button href="/gallery" variant="secondary" size="md" showArrow>
          View Full Gallery
        </Button>
      </div>
    </Section>
  );
}