import React from "react";
import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfoCard from "@/components/contact/ContactInfoCard";
import MapEmbed from "@/components/contact/MapEmbed";
import BreadCrumb from "@/components/shared/BreadCrumb";
import IrisBackground from "@/components/shared/IrisBackground";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Glass Agencies in Ambala Cantt, India. Send a clinical instrument quote request, or chat directly via phone and WhatsApp.",
};

export default function ContactPage() {
  return (
    <div className="bg-surface min-h-screen">
      {/* Page Header */}
      <section className="relative bg-primary py-12 sm:py-16 overflow-hidden border-b border-primary-mid/20 z-10 flex flex-col justify-center">
        <IrisBackground className="absolute right-[-10%] top-1/2 -translate-y-1/2 opacity-[0.08]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <BreadCrumb items={[{ label: "Contact" }]} />
          <h1 className="display-md sm:display-lg font-display text-white mt-4">
            Get in Touch
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 font-body mt-2 max-w-xl leading-relaxed">
            We respond within 2 hours on WhatsApp. Operating Monday to Saturday, 9:00 AM – 6:00 PM IST.
          </p>
        </div>
      </section>

      {/* Two Column Section */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Form (7 cols) */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Right Column: Info Cards (5 cols) */}
          <div className="lg:col-span-5">
            <ContactInfoCard />
          </div>
        </div>

        {/* Map Embed */}
        <div className="mt-12 sm:mt-16">
          <h3 className="heading-lg text-primary mb-6 font-semibold">
            Our Location in Ambala Cantt
          </h3>
          <MapEmbed />
        </div>
      </section>
    </div>
  );
}
