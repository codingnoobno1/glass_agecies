import React from "react";
import { Factory, Award, Truck, PhoneCall } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function WhyChooseUs() {
  const usps = [
    {
      icon: <Factory className="w-6 h-6 text-primary" />,
      title: "Direct Manufacturer",
      desc: "No middleman, distributor, or dealer markups. You get premium quality at manufacturer-direct prices.",
    },
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: "ISO & CE Certified",
      desc: "Strict adherence to international standards. Built with ISO 9001:2015, ISO 13485:2003, and CE standards.",
    },
    {
      icon: <Truck className="w-6 h-6 text-primary" />,
      title: "Pan-India Shipping",
      desc: "Fast, secure, and insured courier delivery directly to your clinic, hospital, or optical workshop anywhere in India.",
    },
    {
      icon: <PhoneCall className="w-6 h-6 text-primary" />,
      title: "Expert Support",
      desc: "Speak directly with senior representative Nitin Chopra (9896807858) for personalized guidance and bulk quotes.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Our Credentials"
            title="Why Choose Glass Agencies?"
            subtitle="Equipping eye care professionals across India with clinical instruments that combine precision engineering and exceptional value."
            className="mb-12 sm:mb-16"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {usps.map((usp, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <div className="flex flex-col items-center text-center p-6 bg-surface rounded-xl border border-border-brand-light hover:border-accent hover:shadow-card transition-all duration-300 h-full group">
                <div className="p-4 bg-primary-light/10 text-primary rounded-full mb-5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {React.cloneElement(usp.icon, {
                    className: "w-6 h-6 group-hover:text-white transition-colors duration-300",
                  })}
                </div>
                <h3 className="heading-md text-primary mb-3">{usp.title}</h3>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-body">
                  {usp.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
