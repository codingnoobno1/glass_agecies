import React from "react";

export default function MapEmbed() {
  return (
    <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-border-brand-light">
      <iframe
        src="https://maps.google.com/maps?q=Ambala+Cantt,+Haryana,+India&output=embed"
        width="100%"
        height="400"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        title="Glass Agencies Location Map"
        className="w-full grayscale hover:grayscale-0 transition-all duration-300"
      />
    </div>
  );
}
