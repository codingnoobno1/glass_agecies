"use client";

import React from "react";
import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { products } from "@/data/products";
import { getCategoryColor } from "@/lib/utils";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24 bg-white relative z-20 border-t border-border-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Reviews"
            title="Trusted by Doctors Across India"
            subtitle="Read what leading ophthalmologists, optometrists, and medical directors say about our instruments and direct-to-clinic service."
            className="mb-16"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => {
            // Find the category of the product to style the left border
            const productMatch = products.find((p) => p.name === testimonial.product);
            const category = productMatch ? productMatch.category : "Diagnostic Instruments";
            const categoryColors = getCategoryColor(category);

            // Translate category color mapping to border classes
            const borderColors: Record<string, string> = {
              "text-blue-800": "border-l-blue-600",
              "text-green-800": "border-l-green-600",
              "text-purple-800": "border-l-purple-600",
              "text-amber-800": "border-l-amber-600",
              "text-cyan-800": "border-l-cyan-600",
              "text-red-800": "border-l-red-600",
            };
            const borderClass = borderColors[categoryColors.text] || "border-l-primary";

            return (
              <ScrollReveal key={testimonial.id} delay={idx * 0.1}>
                <div
                  className={`bg-surface border-l-4 ${borderClass} rounded-r-xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 h-full flex flex-col justify-between`}
                >
                  <div className="space-y-4">
                    {/* Star Rating */}
                    <div className="flex space-x-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-4.5 h-4.5 text-warm fill-current" />
                      ))}
                    </div>

                    {/* Review text */}
                    <p className="text-xs sm:text-sm text-text-brand leading-relaxed font-body italic">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border-brand-light">
                    <h4 className="text-sm font-bold text-primary">
                      {testimonial.name}
                    </h4>
                    <p className="text-[11px] text-text-secondary">
                      {testimonial.title}
                    </p>
                    <p className="text-[11px] text-text-muted font-semibold mt-0.5">
                      {testimonial.hospital}
                    </p>

                    <div className="mt-4 inline-flex items-center gap-1 bg-white border border-border-brand-light rounded-md py-1 px-2.5 text-[10px] text-text-secondary">
                      <span className="font-semibold text-primary">Purchased:</span>
                      <span className="truncate max-w-[150px] sm:max-w-[180px] inline-block font-body">
                        {testimonial.product}
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
