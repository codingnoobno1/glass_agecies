"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageSquare } from "lucide-react";
import { whatsappLink } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav
        className={`sticky top-0 z-40 w-full transition-all duration-300 font-body ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md shadow-md border-b border-border-brand-light"
            : "bg-white border-b border-border-brand-light"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* Left Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="flex items-center gap-2" onClick={handleLinkClick}>
                {/* SVG eye lens logo */}
                <svg
                  className="w-8 h-8 sm:w-10 sm:h-10 text-primary"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="6" />
                  <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="4" />
                  <ellipse cx="50" cy="50" rx="45" ry="15" stroke="currentColor" strokeWidth="4" />
                  <ellipse cx="50" cy="50" rx="15" ry="45" stroke="currentColor" strokeWidth="4" />
                  <circle cx="50" cy="50" r="6" fill="var(--accent)" />
                </svg>
                <div className="flex flex-col">
                  <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-primary leading-tight">
                    Glass Agencies
                  </span>
                  <span className="text-[9px] uppercase tracking-widest text-accent-dark font-semibold">
                    Ophthalmic Instruments
                  </span>
                </div>
              </Link>
            </div>

            {/* Center Navigation Links (Desktop) */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-sm font-semibold transition-colors py-2 relative ${
                      isActive
                        ? "text-primary font-bold"
                        : "text-text-secondary hover:text-primary"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-accent rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right CTA Button (Desktop) */}
            <div className="hidden md:block">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-sm font-semibold rounded-lg text-white bg-primary hover:bg-primary-mid shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Get a Quote
              </a>
            </div>

            {/* Hamburger Button (Mobile) */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-surface-alt transition-colors focus:outline-none"
                aria-label="Toggle Main Menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Full-Screen Drawer Menu */}
        <div
          className={`fixed inset-0 top-[88px] sm:top-[96px] z-50 w-full bg-white transition-all duration-300 md:hidden border-t border-border-brand-light flex flex-col ${
            isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
          }`}
        >
          <div className="px-6 py-8 flex flex-col space-y-6 flex-grow">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`text-lg font-semibold py-2 transition-colors border-b border-border-brand-light ${
                    isActive ? "text-primary font-bold" : "text-text-secondary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-6 flex flex-col space-y-4">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="w-full flex items-center justify-center gap-2 px-5 py-3.5 border border-transparent text-base font-semibold rounded-lg text-white bg-whatsapp hover:bg-whatsapp-dark shadow-sm transition-colors"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                Chat on WhatsApp
              </a>
              <a
                href="tel:9896807858"
                className="w-full flex items-center justify-center gap-2 px-5 py-3.5 border border-primary text-base font-semibold rounded-lg text-primary hover:bg-surface-alt transition-colors text-center"
              >
                Call: 9896807858
              </a>
            </div>
          </div>
          <div className="bg-surface-alt py-4 px-6 text-center text-xs text-text-muted">
            ISO 9001:2015 | ISO 13485 | CE Certified Ophthalmic Manufacturer
          </div>
        </div>
      </nav>
    </>
  );
}
