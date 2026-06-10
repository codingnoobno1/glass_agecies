import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products } from "@/data/products";
import ProductDetail from "@/components/products/ProductDetail";
import RelatedProducts from "@/components/products/RelatedProducts";
import { whatsappLink } from "@/lib/utils";
import { MessageSquare } from "lucide-react";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

// Generate metadata dynamically for SEO
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const idVal = parseInt(id);
  const product = products.find((p) => p.id === idVal);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: `${product.name} - ${product.category}. ${product.description} Manufacturer direct pricing from Ambala, India.`,
    openGraph: {
      title: `${product.name} | Glass Agencies`,
      description: product.description,
      url: `https://glassagencies.com/products/${product.id}`,
    },
  };
}

// Generate static routes for all 61 products at build time
export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  const idVal = parseInt(id);
  const product = products.find((p) => p.id === idVal);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-white min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Core Product Info */}
        <ProductDetail product={product} />

        {/* Related Products Grid */}
        <RelatedProducts currentProduct={product} allProducts={products} />

        {/* Consider Bulk Banner */}
        <div className="bg-surface-alt rounded-2xl border border-border-brand-light p-6 sm:p-8 mt-12 text-center max-w-4xl mx-auto font-body">
          <h4 className="heading-md text-primary mb-2">Also Consider</h4>
          <p className="text-xs sm:text-sm text-text-secondary mb-6 max-w-xl mx-auto">
            Want to compare clinical specifications, need multiple units for a hospital, or want a custom package proposal? Let us assist you.
          </p>
          <a
            href={whatsappLink(`Comparison/Bulk Quote for GA-${1000 + product.id}: ${product.name}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-whatsapp hover:bg-whatsapp-dark text-white text-xs sm:text-sm font-semibold rounded-lg shadow-sm transition-colors text-center"
          >
            <MessageSquare className="w-4.5 h-4.5 fill-current" />
            WhatsApp for Custom Package Proposal
          </a>
        </div>
      </div>
    </div>
  );
}
