"use client";

import React from "react";
import { MessageSquare, Mail, Phone, Award, ArrowLeft, Microscope, Eye, Glasses, ScanEye, Aperture, Stethoscope, Grid3X3 } from "lucide-react";
import Link from "next/link";
import { Product } from "@/data/products";
import { whatsappLink, emailLink, getCategoryColor, getCategoryIcon, formatPrice } from "@/lib/utils";
import PriceTag from "@/components/ui/PriceTag";
import Badge from "@/components/ui/Badge";
import BreadCrumb from "@/components/shared/BreadCrumb";

const IconMapper: Record<string, React.ComponentType<{ className?: string }>> = {
  Microscope,
  Eye,
  Glasses,
  ScanEye,
  Aperture,
  Stethoscope,
  Grid3X3,
};

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const categoryIconName = getCategoryIcon(product.category);
  const IconComponent = IconMapper[categoryIconName] || Grid3X3;
  const categoryColors = getCategoryColor(product.category);

  const specs = [
    { name: "Category", value: product.category },
    { name: "Price", value: `${formatPrice(product.price)} nett` },
    { name: "Tax Rate", value: "+ 12% GST charged extra" },
    { name: "Packing Charges", value: "Included in listed price" },
    { name: "Delivery Status", value: "Pan-India shipping via courier" },
    { name: "Origin of Device", value: "Ambala Cantt, Haryana, India" },
    { name: "Compliance Certs", value: "ISO 9001:2015, ISO 13485, CE" },
    { name: "Price Validity", value: "15 Days from quotation date" },
  ];

  return (
    <div className="bg-white py-8 px-4 sm:px-6 lg:px-8 font-body max-w-7xl mx-auto">
      {/* Back to Products Link */}
      <div className="mb-6">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-text-secondary hover:text-primary transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
          Back to Catalogue
        </Link>
      </div>

      <BreadCrumb
        items={[
          { label: "Products", href: "/products" },
          { label: product.category, href: `/products?category=${encodeURIComponent(product.category)}` },
          { label: product.name },
        ]}
      />

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-6">
        {/* Left Column: Visual Panel (40%) */}
        <div className="lg:col-span-5">
          <div className="relative bg-surface-alt border border-border-brand-light rounded-2xl flex items-center justify-center p-8 sm:p-12 aspect-square max-w-md mx-auto lg:max-w-none shadow-sm">
            {/* Category badge overlaid top-left */}
            <div className="absolute top-4 left-4">
              <Badge category={product.category} />
            </div>

            {/* Cert stamp bottom-right */}
            <div className="absolute bottom-4 right-4 flex items-center gap-1 text-[10px] uppercase font-bold text-primary bg-white/80 backdrop-blur-sm border border-border-brand px-2.5 py-1 rounded-full shadow-sm">
              <Award className="w-3.5 h-3.5 text-accent-dark" />
              <span>ISO Certified</span>
            </div>

            {/* Centered Large SVG Icon */}
            <div
              className="p-8 rounded-full shadow-inner bg-white/70"
              style={{
                color: categoryColors.text === "text-blue-800" ? "#2563EB" : categoryColors.text === "text-green-800" ? "#16A34A" : categoryColors.text === "text-purple-800" ? "#7C3AED" : categoryColors.text === "text-amber-800" ? "#D97706" : categoryColors.text === "text-cyan-800" ? "#0891B2" : "#DC2626",
              }}
            >
              <IconComponent className="w-24 h-24 sm:w-28 sm:h-28" />
            </div>
          </div>
        </div>

        {/* Right Column: Info Panel (60%) */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap gap-2 items-center mb-3">
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{
                  color: categoryColors.text === "text-blue-800" ? "#2563EB" : categoryColors.text === "text-green-800" ? "#16A34A" : categoryColors.text === "text-purple-800" ? "#7C3AED" : categoryColors.text === "text-amber-800" ? "#D97706" : categoryColors.text === "text-cyan-800" ? "#0891B2" : "#DC2626",
                }}
              >
                {product.category}
              </span>
              <span className="text-text-muted">•</span>
              <span className="text-xs font-semibold text-text-secondary">
                Model ID: GA-{1000 + product.id}
              </span>
            </div>

            {/* Product Name */}
            <h1 className="display-md text-primary font-bold mb-4">
              {product.name}
            </h1>

            {/* Ratings / Badges */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-warm">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-base">★</span>
                ))}
              </div>
              <span className="text-xs text-text-secondary font-semibold">
                5.0 Verified (ISO 9001 Compliance)
              </span>
            </div>

            {/* Price section */}
            <div className="bg-surface rounded-xl border border-border-brand-light p-4 mb-6">
              <PriceTag price={product.price} size="lg" showSubtitle={false} />
              <div className="mt-3 text-xs text-text-secondary space-y-1.5 border-t border-border-brand-light pt-3">
                <p className="flex items-center gap-2">
                  <span className="text-accent-dark font-semibold">✓</span>
                  <span>12% GST charged extra on final billing</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-accent-dark font-semibold">✓</span>
                  <span>Packing included. Courier charges extra at actual.</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-accent-dark font-semibold">✓</span>
                  <span>Price quotes valid for 15 days from enquiry date.</span>
                </p>
              </div>
            </div>

            {/* About / Description */}
            <div className="space-y-4 mb-8">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-1.5">
                  About this Instrument
                </h3>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {product.description}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-1.5">
                  Common Clinical Uses
                </h3>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed bg-surface-alt rounded-lg px-4 py-2 border-l-2 border-accent-dark">
                  {product.uses}
                </p>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-4 border-t border-border-brand-light pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={whatsappLink(product.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-grow flex items-center justify-center gap-2 py-3 px-6 bg-whatsapp hover:bg-whatsapp-dark text-white font-semibold rounded-lg shadow-sm transition-colors text-center"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                Enquire on WhatsApp
              </a>
              <a
                href={emailLink(product.name)}
                className="flex-grow flex items-center justify-center gap-2 py-3 px-6 border-2 border-primary text-primary hover:bg-surface-alt font-semibold rounded-lg transition-colors text-center"
              >
                <Mail className="w-5 h-5" />
                Email Quote Request
              </a>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-text-secondary py-1">
              <Phone className="w-4 h-4 text-accent-dark" />
              <span>Or call representative Nitin Chopra directly:</span>
              <a href="tel:9896807858" className="font-bold text-primary hover:underline">
                9896807858
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications Table */}
      <div className="mt-12 sm:mt-16">
        <h3 className="heading-lg text-primary mb-6">Product Specifications</h3>
        <div className="overflow-x-auto border border-border-brand-light rounded-xl">
          <table className="min-w-full divide-y divide-border-brand-light text-xs sm:text-sm">
            <tbody className="divide-y divide-border-brand-light bg-white">
              {specs.map((spec, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-surface-alt/30" : "bg-white"}>
                  <td className="px-6 py-4 font-bold text-primary w-1/3">
                    {spec.name}
                  </td>
                  <td className="px-6 py-4 text-text-secondary">
                    {spec.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
