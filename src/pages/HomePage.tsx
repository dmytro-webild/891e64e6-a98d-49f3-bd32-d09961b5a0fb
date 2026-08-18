import React from 'react';
import HeroSection from './HomePage/sections/Hero';
import PhilosophySection from './HomePage/sections/Philosophy';
import FeaturedSection from './HomePage/sections/Featured';
import ReviewsSection from './HomePage/sections/Reviews';
import ContactSection from './HomePage/sections/Contact';


import LogosSection from './HomePage/sections/Logos';export default function HomePage(): React.JSX.Element {
  return (
    <>
      <HeroSection />
      <LogosSection />
      <PhilosophySection />
      <FeaturedSection />
      <ReviewsSection />
      <ContactSection />
    </>
  );
}