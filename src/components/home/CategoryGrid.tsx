"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Microscope, Eye, Glasses, ScanEye, Aperture, Stethoscope, Grid3X3 } from "lucide-react";
import { categories } from "@/data/categories";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";

const IconMapper: Record<string, React.ComponentType<{ className?: string }>> = {
  Microscope,
  Eye,
  Glasses,
  ScanEye,
  Aperture,
  Stethoscope,
  Grid3X3,
};

export default function CategoryGrid() {
  // Exclude the 'all' category
  const activeCategories = categories.filter((cat) => cat.id !== "all");

  return (
    <section className="py-16 sm:py-24 bg-surface relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Specialized Range"
            title="Shop by Category"
            subtitle="Explore our comprehensive range of high-quality ophthalmic and optometry equipment direct from the manufacturer."
            className="mb-12 sm:mb-16"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {activeCategories.map((category, index) => {
            const IconComponent = IconMapper[category.icon] || Grid3X3;

            return (
              <ScrollReveal key={category.id} delay={index * 0.1}>
                <Link
                  href={`/products?category=${encodeURIComponent(category.id)}`}
                  className="group block bg-white border border-border-brand-light rounded-xl p-6 sm:p-8 hover:shadow-card-hover hover:border-transparent transition-all duration-300 relative overflow-hidden"
                  style={
                    {
                      "--hover-tint": `${category.color}08`,
                    } as React.CSSProperties
                  }
                >
                  {/* Subtle tint overlay on hover */}
                  <span
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ backgroundColor: `${category.color}05` }}
                  />

                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <div
                      className="p-3.5 rounded-xl transition-colors duration-300"
                      style={{
                        backgroundColor: `${category.color}10`,
                        color: category.color,
                      }}
                    >
                      <IconComponent className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <span
                      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider font-body"
                      style={{
                        backgroundColor: `${category.color}15`,
                        color: category.color,
                      }}
                    >
                      {category.count} Products
                    </span>
                  </div>

                  <h3 className="heading-md text-primary mb-2 relative z-10 group-hover:text-primary-mid transition-colors">
                    {category.label}
                  </h3>

                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-6 relative z-10 min-h-[40px]">
                    {category.description}
                  </p>

                  <div className="flex items-center text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 relative z-10 font-body">
                    <span style={{ color: category.color }}>Explore Category</span>
                    <ArrowRight
                      className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1.5"
                      style={{ color: category.color }}
                    />
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
