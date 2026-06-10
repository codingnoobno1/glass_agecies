import React from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  align?: "left" | "center";
  className?: string;
  inverse?: boolean;
}

export default function SectionHeader({
  title,
  subtitle,
  eyebrow,
  align = "center",
  className = "",
  inverse = false,
}: SectionHeaderProps) {
  const alignment = {
    left: "text-left",
    center: "text-center mx-auto",
  };

  return (
    <div className={`max-w-3xl font-body ${alignment[align]} ${className}`}>
      {eyebrow && (
        <span
          className={`label inline-block text-xs font-bold tracking-widest uppercase mb-2 ${
            inverse ? "text-accent-light" : "text-accent-dark"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`display-md sm:display-lg tracking-tight font-display mb-3 ${
          inverse ? "text-white" : "text-primary"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`body-md sm:body-lg max-w-2xl ${
            align === "center" ? "mx-auto" : ""
          } ${inverse ? "text-slate-300" : "text-text-secondary"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
