import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import HeroBillboardBrand from '@/components/sections/hero/HeroBillboardBrand';
import SocialProofMarquee from '@/components/sections/social-proof/SocialProofMarquee';
import TestimonialMarqueeCards from '@/components/sections/testimonial/TestimonialMarqueeCards';
import { Shield, Target, Zap } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboardBrand
      brand="KAKUSEI APPAREL"
      description="Awakening. The moment your potential becomes your purpose."
      primaryButton={{
        text: "SHOP THE COLLECTION",
        href: "/haki",
      }}
      secondaryButton={{
        text: "DISCOVER",
        href: "/about",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/portrait-extraterrestrial-creature-alien_23-2151451325.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="philosophy" data-section="philosophy">
    <SectionErrorBoundary name="philosophy">
          <AboutFeaturesSplit
      tag="PHILOSOPHY"
      title="THE AWAKENING"
      description="KAKUSEI is built for those who found their edge through the intensity of anime culture. It's not just apparel; it's a manifestation of the moment you step into your power."
      items={[
        {
          icon: Zap,
          title: "INTENSITY",
          description: "High-impact designs built for the modern individual.",
        },
        {
          icon: Target,
          title: "PURPOSE",
          description: "Every garment serves a narrative of self-realization.",
        },
        {
          icon: Shield,
          title: "RESILIENCE",
          description: "Crafted for comfort, styled for the battlefield of daily life.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/reflections-abstract-background_1017-2648.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="featured" data-section="featured">
    <SectionErrorBoundary name="featured">
          <FeaturesImageBento
      tag="COLLECTION"
      title="HAKI COLLECTION"
      description="Our signature headwear line, designed with the precision of a swordsman."
      items={[
        {
          title: "HAKI 001",
          description: "Black/Green/White cross-sword embroidery.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-wearing-jacket-pink-hat_176474-92905.jpg",
        },
        {
          title: "HAKI 002",
          description: "Bold orange mesh trucker.",
          imageSrc: "http://img.b2bpic.net/free-photo/fedora-hats-arrangement-studio_23-2150737097.jpg",
        },
        {
          title: "HAKI 003",
          description: "Tan/Red cloud puff design.",
          imageSrc: "http://img.b2bpic.net/free-photo/creative-trucker-hat-still-life_23-2149504627.jpg",
        },
        {
          title: "COMING SOON",
          description: "New releases dropping monthly.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-dressed-2000-s-fashion-style_23-2149870087.jpg",
        },
        {
          title: "LIMITED",
          description: "Run limited to 100 pieces.",
          imageSrc: "http://img.b2bpic.net/free-photo/fedora-hats-studio-still-life_23-2150744057.jpg",
        },
        {
          title: "QUALITY",
          description: "Premium Japanese-inspired specs.",
          imageSrc: "http://img.b2bpic.net/free-photo/expressive-teenage-girl-is-posing_176474-60321.jpg",
        },
        {
          title: "THE HAKI",
          description: "Unlock your potential.",
          imageSrc: "http://img.b2bpic.net/free-photo/mature-woman-posing-studio_176474-72986.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="social-proof" data-section="social-proof">
    <SectionErrorBoundary name="social-proof">
          <SocialProofMarquee
      tag="AFFILIATES"
      title="JOINED BY LEGENDS"
      description="Represented by creators, athletes, and anime enthusiasts worldwide."
      names={[
        "HAKI LABS",
        "NINJA GEAR",
        "TECHWEAR VIBES",
        "OTAKU MODE",
        "STREET STYLE DAILY",
        "MODERN NINJA",
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonial" data-section="testimonial">
    <SectionErrorBoundary name="testimonial">
          <TestimonialMarqueeCards
      tag="COMMUNITY"
      title="THE AWAKENED"
      description="Feedback from the frontline of street culture."
      textAnimation="slide-up"
      testimonials={[
        {
          name: "Kenji S.",
          role: "Designer",
          quote: "The HAKI line is unparalleled. Real quality.",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-young-african-man-standing-outdoors_171337-6951.jpg",
        },
        {
          name: "Sarah M.",
          role: "Stylist",
          quote: "KAKUSEI captures the essence of modern streetwear perfectly.",
          imageSrc: "http://img.b2bpic.net/free-photo/studio-portrait-beautiful-brunette-caucasian-girl-with-long-wavy-hair-wearing-denim-jacket-stylish-grey-hat-she-is-holding-hat-with-manicured-hand-smiling-camera-flirting-with-camera_132075-12409.jpg",
        },
        {
          name: "Alex R.",
          role: "Content Creator",
          quote: "Best gear I have ever owned. High quality embroidery.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-stylish-skateboarder-black-hoodie-cap-sits-ramp-skatepark-summer-time_613910-20869.jpg",
        },
        {
          name: "Hiro T.",
          role: "Athlete",
          quote: "Built for the daily grind. Comfortable and sharp.",
          imageSrc: "http://img.b2bpic.net/free-photo/sideways-image-attractive-trendy-young-caucasian-unshaven-male-wearing-stylish-snapback_343059-3698.jpg",
        },
        {
          name: "Mia L.",
          role: "Artist",
          quote: "The philosophy behind the brand resonates with my work.",
          imageSrc: "http://img.b2bpic.net/free-photo/brunette-girl-bites-her-lip-sight-bun-with-icing-close-up-portrait-stylish-blogger-traveling-france_197531-12007.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
