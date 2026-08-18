import FooterMinimal from '@/components/sections/footer/FooterMinimal';
import NavbarCentered from '@/components/ui/NavbarCentered';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Instagram, Music } from "lucide-react";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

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
    "href": "/contact"
  },
  {
    "name": "Hero",
    "href": "#hero"
  },
  {
    "name": "Philosophy",
    "href": "#philosophy"
  },
  {
    "name": "Featured",
    "href": "#featured"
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
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterMinimal
      brand="KAKUSEI APPAREL © 2024"
      copyright="All Rights Reserved."
      socialLinks={[
        {
          icon: Music,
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
