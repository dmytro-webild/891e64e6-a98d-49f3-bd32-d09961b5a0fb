import ContactCta from '@/components/sections/contact/ContactCta';
import PolicyContent from '@/components/sections/legal/PolicyContent';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function ContactPage() {
  return (
    <>
  <div id="contact-section" data-section="contact-section">
    <SectionErrorBoundary name="contact-section">
          <ContactCta
      tag="CONNECT"
      text="STAY AWAKENED. FOLLOW @KAKUSEIAPPAREL ON TIKTOK."
      primaryButton={{
        text: "FOLLOW US",
        href: "https://tiktok.com/@kakuseiapparel",
      }}
      secondaryButton={{
        text: "EMAIL US",
        href: "mailto:hello@kakuseiapparel.com",
      }}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="legal" data-section="legal">
    <SectionErrorBoundary name="legal">
          <PolicyContent
      title="OUR TERMS"
      subtitle="Everything you need to know."
      sections={[
        {
          heading: "Privacy Commitment",
          content: [
            {
              type: "paragraph",
              text: "We respect your data as much as we respect our design.",
            },
          ],
        },
        {
          heading: "Shipping Policy",
          content: [
            {
              type: "list",
              items: [
                "Standard: 3-5 days",
                "Express: 1-2 days",
                "Global: 7-14 days",
              ],
            },
          ],
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
