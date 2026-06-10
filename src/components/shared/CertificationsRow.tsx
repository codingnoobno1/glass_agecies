import React from "react";
import { Award, ShieldCheck, CheckCircle2, CheckCircle } from "lucide-react";

export default function CertificationsRow() {
  const certs = [
    {
      icon: <Award className="w-5 h-5 text-accent" />,
      title: "ISO 9001:2015",
      desc: "Quality Management System Certified",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-accent" />,
      title: "ISO 13485:2003",
      desc: "Medical Devices Standards",
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-accent" />,
      title: "CE Certified",
      desc: "European Health & Safety Conformity",
    },
    {
      icon: <CheckCircle className="w-5 h-5 text-accent" />,
      title: "D&B Verified",
      desc: "Dun & Bradstreet Registered Business",
    },
  ];

  return (
    <div className="bg-white border-y border-border-brand-light py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {certs.map((cert, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center space-y-2 p-3 border-r border-border-brand-light last:border-0 md:even:border-r md:last:border-0"
            >
              <div className="p-2 bg-surface-alt rounded-full">{cert.icon}</div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary">
                {cert.title}
              </h4>
              <p className="text-[10px] text-text-secondary leading-tight hidden sm:block">
                {cert.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
