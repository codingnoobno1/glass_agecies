import React from "react";
import { MessageSquare, Phone } from "lucide-react";
import { whatsappLink } from "@/lib/utils";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function CTABanner() {
  return (
    <section className="relative bg-gradient-to-r from-primary to-primary-mid py-16 sm:py-20 border-t border-accent/15 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto">
            <h2 className="display-md text-white mb-4 tracking-tight leading-tight">
              Need a Bulk Order or Custom Quote?
            </h2>
            <p className="text-sm sm:text-base text-slate-200 mb-8 sm:mb-10 max-w-xl mx-auto leading-relaxed font-body">
              Whether you are setting up a new eye clinic, equipping an OT, or ordering for a medical college, speak directly with our team for bulk pricing.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-transparent text-sm sm:text-base font-semibold rounded-lg text-primary bg-white hover:bg-slate-100 shadow-md transition-all hover:scale-[1.02] active:scale-[0.98] font-body"
              >
                <MessageSquare className="w-5 h-5 fill-current text-whatsapp" />
                WhatsApp: 9896807858
              </a>
              <a
                href="tel:9896807858"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-white text-sm sm:text-base font-semibold rounded-lg text-white hover:bg-white hover:text-primary transition-all hover:scale-[1.02] active:scale-[0.98] font-body"
              >
                <Phone className="w-5 h-5" />
                Call Nitin Chopra
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
