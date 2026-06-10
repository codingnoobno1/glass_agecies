import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "whatsapp";
  size?: "sm" | "md" | "lg";
  href?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  target,
  rel,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-body font-semibold rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 hover:scale-[1.02] active:scale-[0.98] select-none cursor-pointer";

  const variants = {
    primary: "bg-primary hover:bg-primary-mid text-white focus:ring-primary shadow-sm",
    secondary: "bg-primary-light hover:bg-primary text-white focus:ring-primary-light shadow-sm",
    outline:
      "border border-primary text-primary hover:bg-surface-alt focus:ring-primary",
    ghost: "text-primary hover:bg-surface-alt focus:ring-primary",
    whatsapp: "bg-whatsapp hover:bg-whatsapp-dark text-white focus:ring-whatsapp shadow-sm",
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedStyles} target={target} rel={rel}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedStyles} {...props}>
      {children}
    </button>
  );
}
