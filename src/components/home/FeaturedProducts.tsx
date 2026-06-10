"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function FeaturedProducts() {
  // Pick specific 8 best featured products
  const featuredProductIds = [3, 14, 16, 22, 24, 26, 34, 59];
  const featuredProducts = products.filter((p) => featuredProductIds.includes(p.id));

  return (
    <section className="py-16 sm:py-24 bg-surface-alt/45 border-y border-border-brand-light relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
            <SectionHeader
              eyebrow="Top Sellers"
              title="Best-Selling Instruments"
              subtitle="ISO-certified clinical precision at manufacturer-direct prices."
              align="left"
              className="max-w-2xl mb-0"
            />
            <Link
              href="/products"
              className="inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wider text-accent-dark hover:text-primary transition-colors font-body group"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Mobile Horizontal Scroll | Desktop Grid */}
        <div className="flex overflow-x-auto pb-6 -mx-4 px-4 gap-6 scrollbar-hide md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-x-visible md:pb-0 md:mx-0 md:px-0">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-auto md:flex-shrink"
            >
              <ScrollReveal delay={index * 0.05} yOffset={20} className="h-full">
                <ProductCard product={product} />
              </ScrollReveal>
            </div>
          ))}
        </div>

        {/* Mobile View All CTA */}
        <div className="mt-8 text-center md:hidden">
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 w-full border border-primary text-sm font-bold rounded-lg text-primary hover:bg-surface-alt transition-colors font-body"
          >
            Browse All 61 Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
