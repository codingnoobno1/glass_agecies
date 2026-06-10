"use client";

import React, { useMemo } from "react";
import { Product } from "@/data/products";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  selectedCategory: string;
  searchQuery: string;
  sortOption: string;
  onClearFilters: () => void;
}

export default function ProductGrid({
  products,
  selectedCategory,
  searchQuery,
  sortOption,
  onClearFilters,
}: ProductGridProps) {
  // Filter and sort the products list using useMemo
  const processedProducts = useMemo(() => {
    let result = [...products];

    // 1. Category filter
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // 2. Search query filter
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.uses.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // 3. Sorting
    if (sortOption === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOption === "name-desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else {
      // Default: featured first, then by id/original order
      result.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return a.id - b.id;
      });
    }

    return result;
  }, [products, selectedCategory, searchQuery, sortOption]);

  const resultsCount = processedProducts.length;

  return (
    <div className="w-full font-body py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Results Info Bar */}
      <div className="flex justify-between items-center mb-6 text-xs sm:text-sm text-text-secondary border-b border-border-brand-light pb-4">
        <div>
          Showing <span className="font-bold text-primary">{resultsCount}</span>{" "}
          {resultsCount === 1 ? "instrument" : "instruments"}{" "}
          {selectedCategory !== "all" && (
            <span>
              in <span className="font-bold text-accent-dark">{selectedCategory}</span>
            </span>
          )}
          {searchQuery && (
            <span>
              {" "}
              matching &ldquo;<span className="font-semibold text-primary">{searchQuery}</span>&rdquo;
            </span>
          )}
        </div>
      </div>

      {/* Empty State */}
      {resultsCount === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <svg
            className="w-16 h-16 text-text-muted mb-4 stroke-current"
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
            <circle cx="12" cy="12" r="3" />
            <line x1="2" y1="2" x2="22" y2="22" />
          </svg>
          <h3 className="heading-md text-primary mb-2">No Instruments Found</h3>
          <p className="text-xs sm:text-sm text-text-muted max-w-sm mb-6 leading-relaxed">
            We couldn&apos;t find any instruments matching your current search or filters. Try adjusting your query or click below to reset.
          </p>
          <button
            onClick={onClearFilters}
            className="inline-flex items-center justify-center px-4 py-2 border border-primary text-xs font-semibold rounded-lg text-white bg-primary hover:bg-primary-mid shadow-sm cursor-pointer"
          >
            Clear Filters & Search
          </button>
        </div>
      ) : (
        /* Product Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {processedProducts.map((product) => (
            <div key={product.id} className="h-full">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
