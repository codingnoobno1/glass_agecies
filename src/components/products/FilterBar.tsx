"use client";

import React from "react";
import { Search } from "lucide-react";
import { categories } from "@/data/categories";

interface FilterBarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortOption: string;
  onSortChange: (sort: string) => void;
}

export default function FilterBar({
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  sortOption,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="sticky top-[64px] sm:top-[80px] z-30 bg-white border-b border-border-brand-light shadow-sm w-full font-body py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-4">
        {/* Row 1: Category Tabs (Horizontal Scroll on Mobile) */}
        <div className="flex overflow-x-auto gap-2 pb-2 sm:pb-0 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(cat.id)}
                className={`flex-shrink-0 px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border transition-all cursor-pointer ${
                  isActive
                    ? "bg-primary border-primary text-white shadow-sm"
                    : "bg-surface-alt border-border-brand-light text-text-secondary hover:bg-border-brand-light hover:text-primary"
                }`}
              >
                {cat.label === "All Products" ? "All" : cat.label}
              </button>
            );
          })}
        </div>

        {/* Row 2: Search Input & Sort Selector */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
          {/* Search bar */}
          <div className="relative flex-grow max-w-lg">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="text"
              placeholder="Search by instrument name or keyword..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="block w-full pl-10 pr-4 py-2.5 bg-surface-alt border border-border-brand-light rounded-lg text-sm placeholder-text-muted text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
            />
          </div>

          {/* Sort selector */}
          <div className="flex items-center gap-2">
            <label htmlFor="sort-by" className="text-xs font-semibold text-text-secondary whitespace-nowrap">
              Sort By:
            </label>
            <select
              id="sort-by"
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value)}
              className="bg-surface-alt border border-border-brand-light text-primary rounded-lg text-xs sm:text-sm py-2.5 px-3 focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-colors cursor-pointer font-semibold"
            >
              <option value="default">Default (Featured first)</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
