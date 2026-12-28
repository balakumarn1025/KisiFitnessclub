import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { galleryImages } from "@/config/gallery";

export function GalleryPreview() {
  return (
    <Section className="border-t border-white/10">
      <SectionHeading
        eyebrow="Inside KISIFIT"
        title="A Space Built For Champions"
        description="Every rack, every platform, every detail — designed to help you train at your best."
      />
      <div className="mt-14">
        <GalleryGrid images={galleryImages.slice(0, 6)} columns={3} />
      </div>
      <div className="mt-12 flex justify-center">
        <Button href="/gallery" variant="secondary" size="md" showArrow>
          View Full Gallery
        </Button>
      </div>
    </Section>
  );
}