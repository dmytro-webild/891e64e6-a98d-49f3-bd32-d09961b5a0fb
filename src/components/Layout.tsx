import FooterMinimal from '@/components/sections/footer/FooterMinimal';
import NavbarCentered from '@/components/ui/NavbarCentered';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Instagram, type LucideIcon } from "lucide-react";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-5.2-1.74 2.89 2.89 0 0 1 2.31-2.83V7.63a6.34 6.34 0 1 0 5.48 6.26V9.45a8.28 8.28 0 0 0 4.63 1.4v-4.16a4.84 4.84 0 0 1-1-.07z" />
  </svg>
);

export default function Layout() {
  const navItems = [
    {
      "name": "HOME",
      "href": "/"
    },
    {
      "name": "HAKI COLLECTION",
      "href": "/haki"
    },
    {
      "name": "ABOUT",
      "href": "/about"
    },
    {
      "name": "CONTACT",
      "href": "#contact"
    }
  ];

  return (
    <StyleProvider buttonVariant="magnetic" siteBackground="floatingGradient" heroBackground="gradientBars">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarCentered
          logo="KAKUSEI"
          ctaButton={{
            text: "SHOP",
            href: "https://shopify.com",
          }}
          navItems={navItems}
        />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterMinimal
          brand="KAKUSEI APPAREL © 2026"
          copyright="All Rights Reserved."
          socialLinks={[
            {
              icon: TikTokIcon as unknown as LucideIcon,
              href: "https://tiktok.com/@kakuseiapparel",
            },
            {
              icon: Instagram,
              href: "https://instagram.com",
            },
          ]}
        />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}