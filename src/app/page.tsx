"use client";
import {
  HeroSection,
  PerksSection,
  AboutSection,
  TestimonialsSection,
  FAQSection,
  FooterFragment,
} from "./fragments";
import NavigationFragment from "./fragments/ui/navigation.bar";

export default function Home() {
  return (
    // Give some padding and lets start tracking for responsiveness
    <div className=" flex flex-col  min-h-screen">
      <NavigationFragment />
      <HeroSection />
      <PerksSection />
      <AboutSection />
      <TestimonialsSection />
      <FAQSection />
      <FooterFragment />
    </div>
  );
}
