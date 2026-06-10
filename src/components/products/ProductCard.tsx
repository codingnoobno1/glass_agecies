"use client";

import React from "react";
import Link from "next/link";
import { MessageSquare, ArrowRight, Microscope, Eye, Glasses, ScanEye, Aperture, Stethoscope, Grid3X3 } from "lucide-react";
import { Product } from "@/data/products";
import { whatsappLink, getCategoryColor, getCategoryIcon } from "@/lib/utils";
import PriceTag from "@/components/ui/PriceTag";
import Badge from "@/components/ui/Badge";

const IconMapper: Record<string, React.ComponentType<{ className?: string }>> = {
  Microscope,
  Eye,
  Glasses,
  ScanEye,
  Aperture,
  Stethoscope,
  Grid3X3,
};

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const categoryIconName = getCategoryIcon(product.category);
  const IconComponent = IconMapper[categoryIconName] || Grid3X3;
  const categoryColors = getCategoryColor(product.category);

  return (
    <div className="group bg-white rounded-xl border border-border-brand-light p-5 sm:p-6 shadow-sm hover:shadow-card-hover hover:border-transparent transition-all duration-300 hover:-translate-y-1 flex flex-col h-full font-body relative overflow-hidden">
      {/* Background Subtle Category Color Tint on hover */}
      <span
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ backgroundColor: `${categoryColors.text === "text-blue-800" ? "#2563EB" : categoryColors.text === "text-green-800" ? "#16A34A" : categoryColors.text === "text-purple-800" ? "#7C3AED" : categoryColors.text === "text-amber-800" ? "#D97706" : categoryColors.text === "text-cyan-800" ? "#0891B2" : "#DC2626"}03` }}
      />

      {/* Category Badge */}
      <div className="mb-5 relative z-10 flex justify-between items-center">
        <Badge category={product.category} />
        {product.featured && (
          <span className="text-[9px] bg-warm/15 text-warm-dark border border-warm/20 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
            ★ Best Seller
          </span>
        )}
      </div>

      {/* Centered Large Category Icon */}
      <div className="flex justify-center items-center py-6 sm:py-8 bg-surface-alt/50 rounded-xl mb-5 border border-border-brand-light group-hover:bg-white transition-colors relative z-10">
        <div
          className="p-4 rounded-full transition-transform duration-300 group-hover:scale-110"
          style={{
            backgroundColor: `${categoryColors.text === "text-blue-800" ? "#2563EB" : categoryColors.text === "text-green-800" ? "#16A34A" : categoryColors.text === "text-purple-800" ? "#7C3AED" : categoryColors.text === "text-amber-800" ? "#D97706" : categoryColors.text === "text-cyan-800" ? "#0891B2" : "#DC2626"}10`,
            color: categoryColors.text === "text-blue-800" ? "#2563EB" : categoryColors.text === "text-green-800" ? "#16A34A" : categoryColors.text === "text-purple-800" ? "#7C3AED" : categoryColors.text === "text-amber-800" ? "#D97706" : categoryColors.text === "text-cyan-800" ? "#0891B2" : "#DC2626",
          }}
        >
          <IconComponent className="w-10 h-10 sm:w-12 sm:h-12" />
        </div>
      </div>

      {/* Title */}
      <h3 className="text-sm sm:text-base font-semibold text-primary group-hover:text-primary-mid transition-colors mb-3 line-clamp-2 min-h-[40px] sm:min-h-[48px] relative z-10">
        {product.name}
      </h3>

      {/* Price section */}
      <div className="mb-5 mt-auto relative z-10">
        <PriceTag price={product.price} size="md" />
      </div>

      <div className="border-t border-border-brand-light pt-4 mt-auto space-y-3 relative z-10">
        {/* WhatsApp enquiry button */}
        <a
          href={whatsappLink(product.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-whatsapp hover:bg-whatsapp-dark text-white text-xs sm:text-sm font-semibold rounded-lg shadow-sm transition-colors text-center"
        >
          <MessageSquare className="w-4 h-4 fill-current" />
          Enquire on WhatsApp
        </a>

        {/* View Details Link */}
        <Link
          href={`/products/${product.id}`}
          className="w-full flex items-center justify-center gap-1 py-2 text-xs sm:text-sm font-bold text-primary hover:text-primary-mid transition-colors text-center group/btn"
        >
          <span>View Details</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
