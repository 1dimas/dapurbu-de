"use client";

import NavbarSection from "@/components/sections/NavbarSection";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import ProductsSection from "@/components/sections/ProductsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import FooterSection from "@/components/sections/FooterSection";
import ScrollFloatDemo from "@/components/sections/ScrollFloatDemo";
import MobileNav from "@/components/MobileNav";
import StickyCart from "@/components/StickyCart";

export default function HomePage() {
  return (
    <div className="bg-[#FFFDF7]">
      <NavbarSection />
      {/* Responsive grid: mobile 1-col, tablet 2-col, desktop 3-4 col. Breakpoints: 640px (default), 768px (md), 1024px (lg), 1280px (xl). */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="col-span-full">
          <HeroSection />
        </div>
        <div className="col-span-full">
          <ScrollFloatDemo />
        </div>
        <div className="col-span-full">
          <ProductsSection />
        </div>
        {/* <div className="col-span-full">
          <AboutSection />
        </div>
        <div className="col-span-full md:col-span-2 lg:col-span-3 xl:col-span-4">
          <FeaturesSection />
        </div>
        <div className="col-span-full">
          <TestimonialsSection />
        </div>
        <div className="col-span-full">
          <ContactSection />
        </div>
        <div className="col-span-full">
          <FooterSection />
        </div> */}
      </div>
      <MobileNav />
      <StickyCart />
    </div>
  );
}
      
