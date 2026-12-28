import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { galleryImages } from "@/config/gallery";

export default function Gallery() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Inside The Forge"
        description="A closer look at the space, the equipment, and the people who train here every day."
        image="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=2400&q=85"
      />

      <Section>
        <SectionHeading
          eyebrow="Photo Tour"
          title="Every Detail. Built For Training."
          description="Click any photo to view it full-size."
        />
        <div className="mt-14">
          <GalleryGrid images={galleryImages} columns={3} />
        </div>
      </Section>
    </>
  );
}