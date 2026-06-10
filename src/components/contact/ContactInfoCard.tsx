import React from "react";
import { MapPin, Phone, Mail, Globe, MessageSquare } from "lucide-react";
import { whatsappLink } from "@/lib/utils";

export default function ContactInfoCard() {
  return (
    <div className="space-y-6 font-body">
      {/* Address Card */}
      <div className="bg-white border border-border-brand-light p-6 rounded-2xl shadow-sm flex items-start gap-4">
        <div className="p-3 bg-surface-alt rounded-xl text-primary-light">
          <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-primary mb-1">Corporate Address</h4>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            Glass Agencies <br />
            #5309, Anaj Mandi, Opp Saraswati Book Depot, <br />
            Nr B D High School, Ambala Cantt - 133001, <br />
            Haryana, India
          </p>
        </div>
      </div>

      {/* Phone Card */}
      <div className="bg-white border border-border-brand-light p-6 rounded-2xl shadow-sm flex items-start gap-4">
        <div className="p-3 bg-surface-alt rounded-xl text-primary-light">
          <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-primary mb-1">Phone Enquiries</h4>
          <div className="text-xs sm:text-sm text-text-secondary space-y-0.5">
            <a href="tel:8930407858" className="hover:text-primary transition-colors block font-semibold">
              8930407858
            </a>
            <a href="tel:9896807858" className="hover:text-primary transition-colors block font-semibold">
              9896807858
            </a>
          </div>
          <span className="text-[10px] text-text-muted mt-2 block font-medium">
            Available: Mon–Sat, 9:00 AM – 6:00 PM IST
          </span>
        </div>
      </div>

      {/* Email / Web Card */}
      <div className="bg-white border border-border-brand-light p-6 rounded-2xl shadow-sm flex items-start gap-4">
        <div className="p-3 bg-surface-alt rounded-xl text-primary-light">
          <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-primary mb-1">Online Presence</h4>
          <div className="text-xs sm:text-sm text-text-secondary space-y-0.5 font-semibold">
            <a href="mailto:glassagencies@gmail.com" className="hover:text-primary transition-colors block">
              glassagencies@gmail.com
            </a>
            <a
              href="http://www.glassagencies.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors flex items-center gap-1"
            >
              <Globe className="w-3.5 h-3.5" />
              www.glassagencies.com
            </a>
          </div>
        </div>
      </div>

      {/* Large WhatsApp CTA with pulsing dot */}
      <div className="bg-white border border-border-brand-light p-6 rounded-2xl shadow-sm">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-3 py-4 px-6 bg-whatsapp hover:bg-whatsapp-dark text-white font-semibold rounded-xl shadow-md transition-colors relative"
        >
          {/* Pulsing dot */}
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>
          <MessageSquare className="w-5 h-5 fill-current" />
          Chat on WhatsApp: 9896807858
        </a>
      </div>
    </div>
  );
}
