"use client";

import React, { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { products } from "@/data/products";
import FilterBar from "@/components/products/FilterBar";
import ProductGrid from "@/components/products/ProductGrid";
import BreadCrumb from "@/components/shared/BreadCrumb";

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Derive category directly from URL query parameters (SSOT)
  const selectedCategory = searchParams.get("category") || "all";

  // Local state for search query and sorting
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("default");

  const handleCategoryChange = (category: string) => {
    if (category === "all") {
      router.push("/products");
    } else {
      router.push(`/products?category=${encodeURIComponent(category)}`);
    }
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSortOption("default");
    router.push("/products");
  };

  return (
    <div className="bg-surface min-h-screen">
      {/* Header Band */}
      <div className="bg-primary text-white py-12 border-b border-primary-mid/20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BreadCrumb items={[{ label: "Products" }]} />
          <h1 className="display-md sm:display-lg font-display text-white mt-4">
            Ophthalmic Instruments Catalogue
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-body mt-2 max-w-2xl leading-relaxed">
            Browse our full selection of 61 high-precision eye care instruments and accessories, complete with GST-inclusive manufacturer prices.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <FilterBar
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortOption={sortOption}
        onSortChange={setSortOption}
      />

      {/* Grid */}
      <ProductGrid
        products={products}
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
        sortOption={sortOption}
        onClearFilters={handleClearFilters}
      />
    </div>
  );
}
