"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, MessageSquare, ChevronRight } from "lucide-react";
import IrisBackground from "@/components/shared/IrisBackground";
import { whatsappLink } from "@/lib/utils";

export default function HeroSection() {
  const handleScrollDown = () => {
    const nextSection = document.getElementById("stats-bar");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-primary min-h-[calc(100vh-5rem)] flex flex-col justify-center overflow-hidden py-16 sm:py-24 z-10">
      {/* Dynamic Animated Iris SVG in background */}
      <IrisBackground className="absolute right-[-10%] top-1/2 -translate-y-1/2 opacity-[0.08]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex-grow flex flex-col justify-center w-full">
        <div className="max-w-3xl">
          {/* Eyebrow Label */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-accent-light bg-primary-mid/40 border border-primary-light/30 mb-6 sm:mb-8 font-body">
            🏆 ISO 9001:2015 & CE Certified Manufacturer
          </span>

          {/* Main Heading */}
          <h1 className="display-xl text-white tracking-tight mb-6 leading-[1.05]">
            Where Precision <br className="hidden sm:inline" />
            <span className="text-accent">Meets Vision.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-200 font-body font-normal max-w-xl mb-8 sm:mb-10 leading-relaxed">
            India&apos;s trusted manufacturer of ophthalmic instruments. Equipped with state-of-the-art facilities to serve eye doctors, hospitals, and clinics nationwide.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10 sm:mb-12">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold rounded-lg text-primary bg-white hover:bg-slate-100 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md font-body text-center"
            >
              Browse Catalogue
              <ChevronRight className="w-4 h-4" />
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold rounded-lg text-white bg-whatsapp hover:bg-whatsapp-dark transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md font-body text-center"
            >
              <MessageSquare className="w-5 h-5 fill-current" />
              WhatsApp Enquiry
            </a>
          </div>

          {/* Value Bullet Points */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-6 gap-y-3 pt-6 border-t border-primary-mid/20 text-xs sm:text-sm text-slate-300 font-body">
            <div className="flex items-center gap-2">
              <span className="text-accent font-bold">✓</span>
              <span>60+ Instruments</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent font-bold">✓</span>
              <span>Direct Manufacturer</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent font-bold">✓</span>
              <span>Pan-India Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent font-bold">✓</span>
              <span>12% GST Inclusive Prices</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Bounce Button */}
      <button
        onClick={handleScrollDown}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white hover:text-accent transition-colors animate-bounce p-2 focus:outline-none z-20"
        aria-label="Scroll to stats"
      >
        <ArrowDown className="w-6 h-6" />
      </button>
    </section>
  );
}
