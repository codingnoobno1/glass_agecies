import React from "react";
import { Product } from "@/data/products";
import ProductCard from "./ProductCard";

interface RelatedProductsProps {
  currentProduct: Product;
  allProducts: Product[];
}

export default function RelatedProducts({ currentProduct, allProducts }: RelatedProductsProps) {
  // Find up to 3 products in the same category, excluding the current one
  const related = allProducts
    .filter((p) => p.category === currentProduct.category && p.id !== currentProduct.id)
    .slice(0, 3);

  if (related.length === 0) {
    return null;
  }

  return (
    <div className="font-body mt-12 sm:mt-16 pt-12 border-t border-border-brand-light">
      <h3 className="heading-lg text-primary mb-6">Related Instruments</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {related.map((product) => (
          <div key={product.id} className="h-full">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
