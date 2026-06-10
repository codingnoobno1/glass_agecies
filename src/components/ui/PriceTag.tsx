import React from "react";
import { formatPrice } from "@/lib/utils";

interface PriceTagProps {
  price: number;
  size?: "sm" | "md" | "lg";
  className?: string;
  showSubtitle?: boolean;
}

export default function PriceTag({
  price,
  size = "md",
  className = "",
  showSubtitle = true,
}: PriceTagProps) {
  const sizeClasses = {
    sm: {
      tag: "text-sm sm:text-base text-primary font-bold",
      sub: "text-[9px] text-text-muted block mt-0.5",
    },
    md: {
      tag: "text-lg sm:text-xl text-primary font-bold",
      sub: "text-[10px] text-text-muted block mt-0.5",
    },
    lg: {
      tag: "text-2xl sm:text-3xl text-primary font-bold",
      sub: "text-xs text-text-muted block mt-1",
    },
  };

  return (
    <div className={`font-body ${className}`}>
      <span className={`price ${sizeClasses[size].tag}`}>
        {formatPrice(price)}
      </span>
      {showSubtitle && (
        <span className={sizeClasses[size].sub}>
          + 12% GST & courier charges extra
        </span>
      )}
    </div>
  );
}
