import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import MetricsFeatureCards from '@/components/sections/metrics/MetricsFeatureCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HakiPage() {
  return (
    <>
  <div id="haki-grid" data-section="haki-grid">
    <SectionErrorBoundary name="haki-grid">
          <FeaturesImageBento
      tag="SHOP"
      title="HAKI PRODUCT SHOWCASE"
      description="Explore the full HAKI snapback collection."
      items={[
        {
          title: "HAKI 001",
          description: "No path, only purpose.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-surfer-man-with-his-surfboard_273609-14208.jpg",
        },
        {
          title: "HAKI 002",
          description: "Utility orange trucker style.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-posing-with-trucker-hat_23-2149410211.jpg",
        },
        {
          title: "HAKI 003",
          description: "Cloud puff detailing.",
          imageSrc: "http://img.b2bpic.net/free-photo/image-brunette-girl-looking-directly-camera-with-calm-facial-expression_176532-7035.jpg",
        },
        {
          title: "ACCESSORY",
          description: "High-fashion streetwear design.",
          imageSrc: "http://img.b2bpic.net/free-photo/two-young-african-men-friends-standing-outdoors_171337-6975.jpg",
        },
        {
          title: "LIMITED",
          description: "Exclusive colorway.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-with-graphic-eye-makeup_23-2150723149.jpg",
        },
        {
          title: "QUALITY",
          description: "High-density embroidery.",
          imageSrc: "http://img.b2bpic.net/free-photo/creative-trucker-hat-still-life_23-2149504597.jpg",
        },
        {
          title: "PURPOSE",
          description: "Awaken your style.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-wearing-trucker-hat_23-2149432349.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsFeatureCards
      tag="STATS"
      title="COLLECTION SPECS"
      description="Data behind the precision."
      textAnimation="fade"
      metrics={[
        {
          value: "100",
          title: "PIECES",
          features: [
            "Limited Run",
            "High Density",
            "Premium Mesh",
          ],
        },
        {
          value: "12",
          title: "DESIGNS",
          features: [
            "Original Art",
            "Anime Inspired",
            "Modern Fit",
          ],
        },
        {
          value: "5",
          title: "STARS",
          features: [
            "Global Shipping",
            "Premium Support",
            "Quality Check",
          ],
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
