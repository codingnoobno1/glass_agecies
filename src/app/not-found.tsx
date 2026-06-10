import React from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-surface min-h-[70vh] flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 text-center font-body relative z-20">
      {/* Eye pupil 404 SVG Illustration */}
      <div className="relative mb-8 text-primary">
        <svg
          className="w-36 h-36 sm:w-44 sm:h-44 text-primary opacity-90"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Eye outer border */}
          <path
            d="M5 50C5 50 22.5 15 50 15C77.5 15 95 50 95 50C95 50 77.5 85 50 85C22.5 85 5 50 5 50Z"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Iris */}
          <circle
            cx="50"
            cy="50"
            r="20"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray="4, 4"
          />
          {/* Pupil with 404 text */}
          <circle cx="50" cy="50" r="12" fill="var(--accent)" />
          <text
            x="50%"
            y="53%"
            textAnchor="middle"
            fill="white"
            fontSize="10"
            fontWeight="bold"
            fontFamily="sans-serif"
            dy=".3em"
          >
            404
          </text>
        </svg>
      </div>

      {/* Message */}
      <h1 className="display-md text-primary font-bold mb-2">Page Not Found</h1>
      <p className="text-xs sm:text-sm text-text-secondary max-w-sm mb-8 leading-relaxed">
        Oops — we can&apos;t find that page. The instrument or documentation you&rsquo;re looking for may have moved or is temporarily unavailable.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-sm">
        <Link
          href="/products"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-transparent text-sm font-semibold rounded-lg text-white bg-primary hover:bg-primary-mid shadow-sm transition-colors text-center"
        >
          <Search className="w-4 h-4" />
          Browse Catalogue
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 border-2 border-primary text-primary hover:bg-surface font-semibold rounded-lg transition-colors text-center"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
