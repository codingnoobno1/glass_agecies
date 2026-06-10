"use client";

import React from "react";
import { motion } from "framer-motion";

interface IrisBackgroundProps {
  className?: string;
  opacity?: number;
}

export default function IrisBackground({ className = "", opacity = 0.06 }: IrisBackgroundProps) {
  return (
    <div
      className={`absolute pointer-events-none select-none overflow-hidden z-0 ${className}`}
      style={{
        width: "min(70vw, 600px)",
        height: "min(70vw, 600px)",
      }}
    >
      <motion.svg
        className="w-full h-full"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{ rotate: 360 }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ opacity }}
      >
        {/* Concentric Ellipses / Lenses */}
        <circle cx="100" cy="100" r="90" stroke="#00B4D8" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="80" stroke="#00B4D8" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="70" stroke="#00B4D8" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="60" stroke="#00B4D8" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="50" stroke="#00B4D8" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="40" stroke="#00B4D8" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="30" stroke="#00B4D8" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="20" stroke="#00B4D8" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="10" stroke="#00B4D8" strokeWidth="0.5" />

        {/* Diagonal/Radial spokes representing pupil/iris details */}
        <line x1="10" y1="100" x2="190" y2="100" stroke="#00B4D8" strokeWidth="0.25" strokeDasharray="2, 4" />
        <line x1="100" y1="10" x2="100" y2="190" stroke="#00B4D8" strokeWidth="0.25" strokeDasharray="2, 4" />
        <line x1="36.36" y1="36.36" x2="163.64" y2="163.64" stroke="#00B4D8" strokeWidth="0.25" strokeDasharray="2, 4" />
        <line x1="163.64" y1="36.36" x2="36.36" y2="163.64" stroke="#00B4D8" strokeWidth="0.25" strokeDasharray="2, 4" />
      </motion.svg>
    </div>
  );
}
