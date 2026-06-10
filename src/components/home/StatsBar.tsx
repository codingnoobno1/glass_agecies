"use client";

import React, { useEffect, useState, useRef } from "react";

interface StatItemProps {
  target: number;
  suffix: string;
  label: string;
  duration?: number;
}

function AnimatedCounter({ target, suffix, label, duration = 1000 }: StatItemProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const increment = target / (duration / 16); // ~60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [hasStarted, target, duration]);

  return (
    <div ref={elementRef} className="flex flex-col items-center justify-center p-4">
      <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white price tracking-tight">
        {count}
        {suffix}
      </span>
      <span className="text-[10px] sm:text-xs uppercase tracking-widest text-accent-light font-bold mt-2 font-body">
        {label}
      </span>
    </div>
  );
}

export default function StatsBar() {
  const stats = [
    { target: 60, suffix: "+", label: "Products" },
    { target: 25, suffix: "+", label: "Years Experience" },
    { target: 100, suffix: "%", label: "ISO Certified" },
    { target: 48, suffix: "hr", label: "Dispatch Ready" },
  ];

  return (
    <section id="stats-bar" className="w-full bg-gradient-to-r from-primary to-primary-mid py-8 border-b border-accent/10 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y divide-primary-light/10 lg:divide-y-0 lg:divide-x divide-solid">
          {stats.map((stat, idx) => (
            <div key={idx} className={`${idx >= 2 ? "pt-6 lg:pt-0" : ""} ${idx === 1 ? "border-0 lg:border-r" : ""}`}>
              <AnimatedCounter
                target={stat.target}
                suffix={stat.suffix}
                label={stat.label}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
