import React from "react";
import HeroSection from "@/components/home/HeroSection";
import StatsBar from "@/components/home/StatsBar";
import CertificationsRow from "@/components/shared/CertificationsRow";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ProcessSection from "@/components/home/ProcessSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTABanner from "@/components/home/CTABanner";

export default function Home() {
  return (
    <>
      {/* 1. Hero banner */}
      <HeroSection />

      {/* 2. Numeric counters */}
      <StatsBar />

      {/* 3. Small credentials row */}
      <CertificationsRow />

      {/* 4. Categorized navigation */}
      <CategoryGrid />

      {/* 5. Best sellers grid/carousel */}
      <FeaturedProducts />

      {/* 6. Brand differentiators */}
      <WhyChooseUs />

      {/* 7. Steps on how to purchase */}
      <ProcessSection />

      {/* 8. Doctor endorsements */}
      <TestimonialsSection />

      {/* 9. Direct contact invitation */}
      <CTABanner />
    </>
  );
}
