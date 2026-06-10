import React, { Suspense } from "react";
import type { Metadata } from "next";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse all 61 ISO & CE certified ophthalmic and optometry instruments from Glass Agencies. Find slit lamps, tonometers, refraction trial sets, lenses, and more.",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="py-24 text-center text-text-secondary font-body min-h-[50vh] flex flex-col justify-center items-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4" />
        <span>Loading products catalogue...</span>
      </div>
    }>
      <ProductsClient />
    </Suspense>
  );
}
