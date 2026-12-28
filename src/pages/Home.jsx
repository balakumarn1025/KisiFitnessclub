import { Hero } from "@/components/home/Hero";
import { IntroStrip } from "@/components/home/IntroStrip";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ProgramsPreview } from "@/components/home/ProgramsPreview";
import { FeaturedTrainers } from "@/components/home/FeaturedTrainers";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { MembershipPreview } from "@/components/home/MembershipPreview";
import { CtaBand } from "@/components/home/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <IntroStrip />
      <WhyChooseUs />
      <ProgramsPreview />
      <FeaturedTrainers />
      <GalleryPreview />
      <Testimonials />
      <MembershipPreview />
      <CtaBand />
    </>
  );
}