import React from "react";
import Link from "next/link";
import { MessageSquare, Mail, Phone, MapPin, Clock } from "lucide-react";
import { whatsappLink } from "@/lib/utils";
import { categories } from "@/data/categories";

export default function Footer() {
  const filteredCategories = categories.filter((cat) => cat.id !== "all");

  return (
    <footer className="bg-primary text-white font-body pt-12 pb-6 border-t border-primary-mid/20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Col 1: Brand & Logo */}
          <div className="flex flex-col space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <svg
                className="w-8 h-8 text-accent-light"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="6" />
                <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="4" />
                <ellipse cx="50" cy="50" rx="45" ry="15" stroke="currentColor" strokeWidth="4" />
                <ellipse cx="50" cy="50" rx="15" ry="45" stroke="currentColor" strokeWidth="4" />
                <circle cx="50" cy="50" r="6" fill="var(--warm)" />
              </svg>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold tracking-tight text-white leading-tight">
                  Glass Agencies
                </span>
                <span className="text-[9px] uppercase tracking-widest text-accent-light font-semibold">
                  Ophthalmic Instruments
                </span>
              </div>
            </Link>
            <p className="text-xs text-slate-300 leading-relaxed max-w-xs">
              Precision Instruments for Visionary Care. Leading ISO & CE certified manufacturer and supplier of eye care instruments based in Ambala Cantt, India.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-3 pt-2">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-primary-mid hover:bg-whatsapp rounded-lg transition-colors"
                aria-label="Contact on WhatsApp"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
              </a>
              <a
                href="mailto:glassagencies@gmail.com"
                className="p-2 bg-primary-mid hover:bg-accent rounded-lg transition-colors"
                aria-label="Email Us"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-light">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  All Products Catalogue
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Product Categories */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-light">
              Product Categories
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {filteredCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${encodeURIComponent(cat.id)}`}
                    className="hover:text-white transition-colors block"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-light">
              Contact Details
            </h3>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex gap-2">
                <MapPin className="w-4 h-4 text-accent-light flex-shrink-0" />
                <span>
                  #5309, Anaj Mandi, Opp Saraswati Book Depot, Nr B D High School, Ambala Cantt - 133001, Haryana, India
                </span>
              </li>
              <li className="flex gap-2 items-center">
                <Phone className="w-4 h-4 text-accent-light flex-shrink-0" />
                <a href="tel:9896807858" className="hover:text-white transition-colors">
                  8930407858 / 9896807858
                </a>
              </li>
              <li className="flex gap-2 items-center">
                <Mail className="w-4 h-4 text-accent-light flex-shrink-0" />
                <a href="mailto:glassagencies@gmail.com" className="hover:text-white transition-colors">
                  glassagencies@gmail.com
                </a>
              </li>
              <li className="flex gap-2 items-center">
                <Clock className="w-4 h-4 text-accent-light flex-shrink-0" />
                <span>Mon–Sat, 9:00 AM – 6:00 PM IST</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Separator line */}
        <div className="mt-10 pt-6 border-t border-primary-mid/20 flex flex-col lg:flex-row justify-between items-center gap-4 text-[10px] sm:text-xs text-slate-400">
          {/* Certification Text/Labels */}
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-accent-light font-semibold uppercase">
            <span>🏆 ISO 9001:2015</span>
            <span>🏆 ISO 13485:2003</span>
            <span>🏆 D&B Certified</span>
            <span>🏆 CE Certified</span>
          </div>

          {/* Copyright details */}
          <div className="text-center lg:text-right space-y-1">
            <p>
              &copy; {new Date().getFullYear()} Glass Agencies. All rights reserved.
            </p>
            <p className="text-[10px] text-slate-400">
              All prices ex-works Ambala. GST @ 12% extra. Courier charges billed at actuals upon dispatch. Prices valid for 15 days from date of quotation.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
