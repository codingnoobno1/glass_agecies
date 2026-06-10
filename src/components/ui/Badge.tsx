import React from "react";
import { getCategoryBadgeColor } from "@/lib/utils";

interface BadgeProps {
  category: string;
  className?: string;
}

export default function Badge({ category, className = "" }: BadgeProps) {
  const badgeClasses = getCategoryBadgeColor(category);

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold uppercase tracking-wider border font-body select-none ${badgeClasses} ${className}`}
    >
      {category}
    </span>
  );
}
