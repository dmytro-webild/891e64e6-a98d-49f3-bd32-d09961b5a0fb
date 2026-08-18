import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import AboutTestimonial from '@/components/sections/about/AboutTestimonial';
import { Book, Globe, TrendingUp } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function AboutPage() {
  return (
    <>
  <div id="about-story" data-section="about-story">
    <SectionErrorBoundary name="about-story">
          <AboutFeaturesSplit
      tag="BRAND"
      title="OUR STORY"
      description="KAKUSEI is a philosophy born from the silence before the storm. We bridge the gap between niche anime influence and premium streetwear culture."
      items={[
        {
          icon: Book,
          title: "CULTURE",
          description: "Deeply rooted in the storytelling of anime.",
        },
        {
          icon: TrendingUp,
          title: "EVOLUTION",
          description: "Evolving into a true high-fashion streetwear label.",
        },
        {
          icon: Globe,
          title: "GLOBAL",
          description: "For the awakened everywhere.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/colourful-night-sky-with-stars-nebula_1048-8479.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutTestimonial
      tag="TESTIMONIAL"
      quote="KAKUSEI is more than a store, it's a culture shift."
      author="Marcus V."
      role="Creative Lead"
      imageSrc="http://img.b2bpic.net/free-photo/portrait-young-handsome-male_23-2148884389.jpg"
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
