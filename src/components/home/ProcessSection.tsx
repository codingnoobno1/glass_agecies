import React from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function ProcessSection() {
  const steps = [
    {
      step: "01",
      title: "Browse Catalogue",
      desc: "Find the instruments you need from our comprehensive list of 60+ products.",
    },
    {
      step: "02",
      title: "Submit Enquiry",
      desc: "Enquire directly via WhatsApp, Email, or Phone for instant pricing and availability.",
    },
    {
      step: "03",
      title: "Confirm Invoice",
      desc: "Receive a proforma invoice outlining tax, packing, and courier charges, and confirm.",
    },
    {
      step: "04",
      title: "Secure Delivery",
      desc: "Your order is carefully packed and dispatched via courier straight to your door.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-surface-alt/45 relative z-20 overflow-hidden border-t border-border-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Workflow"
            title="Ordering is Simple"
            subtitle="Follow these four quick steps to equip your clinic or medical facility."
            className="mb-16 sm:mb-20"
          />
        </ScrollReveal>

        {/* Process Steps */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[28px] left-[12.5%] right-[12.5%] h-0.5 bg-border-brand z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.15}>
                <div className="flex flex-col items-center text-center group">
                  {/* Step Number Circle */}
                  <div className="w-14 h-14 rounded-full bg-white border-2 border-primary text-primary flex items-center justify-center font-bold font-body text-lg shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-300 relative">
                    {step.step}
                    {/* Pulsing dot for current step */}
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
                    </span>
                  </div>

                  <h3 className="heading-md text-primary mt-6 mb-3 font-semibold group-hover:text-primary-mid transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed max-w-xs font-body">
                    {step.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
