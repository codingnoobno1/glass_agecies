"use client";

import React, { useEffect, useState } from "react";
import { Phone, Mail, Award } from "lucide-react";

export default function TopBar() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const items = [
    {
      icon: <Phone className="w-3 h-3" />,
      text: "8930407858 / 9896807858",
      href: "tel:9896807858",
    },
    {
      icon: <Mail className="w-3 h-3" />,
      text: "glassagencies@gmail.com",
      href: "mailto:glassagencies@gmail.com",
    },
    {
      icon: <Award className="w-3 h-3" />,
      text: "ISO 9001:2015 | ISO 13485 | CE Certified",
      href: "/about#certifications",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <div className="w-full bg-primary text-white text-[11px] sm:text-xs py-1.5 px-4 font-body border-b border-primary-mid/20 relative z-50">
      {/* Desktop view (shows all inline) */}
      <div className="max-w-7xl mx-auto hidden md:flex justify-between items-center">
        <div className="flex gap-6 items-center">
          <a
            href={items[0].href}
            className="flex items-center gap-1.5 hover:text-accent transition-colors"
          >
            {items[0].icon}
            <span>{items[0].text}</span>
          </a>
          <a
            href={items[1].href}
            className="flex items-center gap-1.5 hover:text-accent transition-colors"
          >
            {items[1].icon}
            <span>{items[1].text}</span>
          </a>
        </div>
        <div className="flex items-center gap-1.5 text-accent-light">
          {items[2].icon}
          <span>{items[2].text}</span>
        </div>
      </div>

      {/* Mobile view (fades/slides through items) */}
      <div className="md:hidden flex justify-center items-center h-5 overflow-hidden relative">
        {items.map((item, idx) => (
          <div
            key={idx}
            className={`absolute transition-all duration-500 ease-in-out flex items-center gap-1.5 ${
              idx === currentIndex
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4 pointer-events-none"
            }`}
          >
            <a
              href={item.href}
              className="flex items-center gap-1.5 justify-center"
            >
              {item.icon}
              <span className="font-semibold text-center whitespace-nowrap">
                {item.text}
              </span>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
