import React from "react";
import type { Metadata } from "next";
import { Award, ShieldCheck, CheckCircle2, CheckCircle, MapPin, Phone, Mail, MessageSquare } from "lucide-react";
import IrisBackground from "@/components/shared/IrisBackground";
import BreadCrumb from "@/components/shared/BreadCrumb";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Glass Agencies, a premier ISO 9001:2015 & CE certified manufacturer of ophthalmic instruments based in Ambala Cantt, India.",
};

export default function AboutPage() {
  const certifications = [
    {
      icon: <Award className="w-8 h-8 text-accent-light" />,
      title: "ISO 9001:2015",
      desc: "Specifies requirements for a quality management system. Ensures consistency, high quality, and customer satisfaction.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-accent-light" />,
      title: "ISO 13485:2003",
      desc: "Specifies requirements for quality management systems in the design and manufacture of medical devices.",
    },
    {
      icon: <CheckCircle2 className="w-8 h-8 text-accent-light" />,
      title: "CE Certified",
      desc: "Conformité Européenne certification ensuring conformity with health, safety, and environmental protection standards.",
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-accent-light" />,
      title: "D&B Certified",
      desc: "Verified Business Status on the Dun & Bradstreet Global Registry, ensuring commercial legitimacy and trust.",
    },
  ];

  const terms = [
    "All quoted prices are nett, ex-works Ambala, India.",
    "Packing charges are fully included in the listed price.",
    "Courier charges will be billed at actual cost upon dispatch.",
    "GST @ 12% will be charged extra on all products during invoicing.",
    "Quoted prices are valid for 15 days from the date of quotation.",
    "For bulk orders, please contact us directly for special discounted pricing.",
    "All products are ISO and CE certified where applicable.",
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Page Header Hero */}
      <section className="relative bg-primary py-16 sm:py-20 overflow-hidden border-b border-primary-mid/20 z-10 flex flex-col justify-center">
        <IrisBackground className="absolute right-[-10%] top-1/2 -translate-y-1/2 opacity-[0.08]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <BreadCrumb items={[{ label: "About" }]} />
          <h1 className="display-md sm:display-lg font-display text-white mt-4">
            About Glass Agencies
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 font-body mt-2 max-w-xl leading-relaxed">
            Precision instruments for visionary care — designed, engineered, and manufactured in Ambala Cantt, India.
          </p>
        </div>
      </section>

      {/* 2. Company Story Section */}
      <section className="py-16 sm:py-24 bg-white relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Story text */}
            <div className="lg:col-span-7 font-body space-y-6">
              <span className="label text-accent-dark font-bold tracking-widest block">
                Our Heritage
              </span>
              <h2 className="display-md text-primary font-bold">
                Serving the Eye Care Community for Over Two Decades
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                Glass Agencies is a premier ISO-certified manufacturer and supplier of high-precision ophthalmic instruments. We are proud to operate out of **Ambala Cantt**, the historic heart and foremost hub of scientific and surgical instrument manufacturing in India.
              </p>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                For more than 20 years, we have served ophthalmologists, optometrists, eye hospitals, and medical universities across India. Our catalog covers diagnostic equipment, refraction accessories, slit lamps, vision charts, and surgical instruments.
              </p>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-semibold">
                By maintaining a direct-manufacturer business model, we eliminate distributor margins and dealer markups. This ensures that clinical eye care practices receive premium devices at fair, ex-factory rates.
              </p>
            </div>

            {/* Visual: Credentials Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="bg-surface-alt rounded-xl p-5 border border-border-brand-light flex flex-col items-center justify-center text-center shadow-sm">
                <Award className="w-8 h-8 text-primary mb-2" />
                <span className="text-xs font-bold text-primary">ISO 9001:2015</span>
                <span className="text-[10px] text-text-secondary mt-1">Quality Standards</span>
              </div>
              <div className="bg-surface-alt rounded-xl p-5 border border-border-brand-light flex flex-col items-center justify-center text-center shadow-sm">
                <ShieldCheck className="w-8 h-8 text-primary mb-2" />
                <span className="text-xs font-bold text-primary">ISO 13485:2003</span>
                <span className="text-[10px] text-text-secondary mt-1">Medical Devices</span>
              </div>
              <div className="bg-surface-alt rounded-xl p-5 border border-border-brand-light flex flex-col items-center justify-center text-center shadow-sm">
                <CheckCircle2 className="w-8 h-8 text-primary mb-2" />
                <span className="text-xs font-bold text-primary">CE Certified</span>
                <span className="text-[10px] text-text-secondary mt-1">Global Safety</span>
              </div>
              <div className="bg-surface-alt rounded-xl p-5 border border-border-brand-light flex flex-col items-center justify-center text-center shadow-sm">
                <CheckCircle className="w-8 h-8 text-primary mb-2" />
                <span className="text-xs font-bold text-primary">D&B Verified</span>
                <span className="text-[10px] text-text-secondary mt-1">Trusted Entity</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Certifications Detail Section */}
      <section id="certifications" className="py-16 sm:py-24 bg-primary text-white relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="Compliance & Safety"
              title="Quality You Can Rely On"
              subtitle="Every instrument we deliver is manufactured under strict medical quality systems, ensuring clinical repeatability."
              inverse={true}
              className="mb-12 sm:mb-16"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="bg-primary-mid/30 border border-primary-light/20 rounded-xl p-6 h-full flex flex-col space-y-4 hover:bg-primary-mid/50 transition-colors duration-300">
                  <div className="p-3 bg-primary-light/20 w-fit rounded-lg">{cert.icon}</div>
                  <h3 className="heading-md font-bold text-white">{cert.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-body">
                    {cert.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Contact Details Section */}
      <section className="py-16 sm:py-24 bg-surface relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              eyebrow="Get In Touch"
              title="Factory Head Office"
              subtitle="Visit us or get in touch for custom pricing, shipping quotes, and commercial inquiries."
              className="mb-12 sm:mb-16"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* 3-Column Info Cards (8 cols) */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6 font-body">
              {/* Card 1: Visit */}
              <div className="bg-white border border-border-brand-light p-6 rounded-xl shadow-sm">
                <MapPin className="w-6 h-6 text-accent-dark mb-4" />
                <h4 className="text-sm font-bold text-primary mb-2">Visit Us</h4>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Glass Agencies, <br />
                  #5309, Anaj Mandi, <br />
                  Opp Saraswati Book Depot, <br />
                  Nr B D High School, <br />
                  Ambala Cantt - 133001, <br />
                  Haryana, India
                </p>
              </div>

              {/* Card 2: Call */}
              <div className="bg-white border border-border-brand-light p-6 rounded-xl shadow-sm">
                <Phone className="w-6 h-6 text-accent-dark mb-4" />
                <h4 className="text-sm font-bold text-primary mb-2">Call Us</h4>
                <div className="text-xs text-text-secondary space-y-1">
                  <a href="tel:8930407858" className="hover:text-primary hover:underline block">
                    8930407858
                  </a>
                  <a href="tel:9896807858" className="hover:text-primary hover:underline block">
                    9896807858
                  </a>
                  <p className="text-[10px] text-text-muted mt-2">
                    Hours: Mon–Sat, 9:00 AM – 6:00 PM IST
                  </p>
                </div>
              </div>

              {/* Card 3: Email */}
              <div className="bg-white border border-border-brand-light p-6 rounded-xl shadow-sm">
                <Mail className="w-6 h-6 text-accent-dark mb-4" />
                <h4 className="text-sm font-bold text-primary mb-2">Write to Us</h4>
                <div className="text-xs text-text-secondary space-y-1">
                  <a href="mailto:glassagencies@gmail.com" className="hover:text-primary hover:underline block">
                    glassagencies@gmail.com
                  </a>
                  <a href="http://www.glassagencies.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline block">
                    www.glassagencies.com
                  </a>
                </div>
              </div>
            </div>

            {/* Representative Card (4 cols) */}
            <div className="lg:col-span-4">
              <div className="bg-white border-2 border-primary/20 p-6 rounded-xl shadow-sm flex flex-col justify-between h-full font-body relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-primary text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-bl-lg">
                  Direct Line
                </div>
                <div>
                  <h4 className="text-base font-bold text-primary mb-1">Nitin Chopra</h4>
                  <p className="text-xs text-text-muted mb-4 font-semibold uppercase tracking-wider">
                    Senior Representative
                  </p>
                  <div className="text-xs text-text-secondary space-y-2">
                    <p className="flex items-center gap-2">
                      <span className="font-bold text-primary">Phone:</span>
                      <a href="tel:9896807858" className="hover:underline">
                        9896807858
                      </a>
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="font-bold text-primary">WhatsApp:</span>
                      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        9896807858
                      </a>
                    </p>
                  </div>
                </div>

                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center justify-center gap-2 py-2.5 px-4 bg-whatsapp hover:bg-whatsapp-dark text-white text-xs sm:text-sm font-semibold rounded-lg shadow-sm transition-colors text-center"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Terms & Conditions Section */}
      <section className="py-16 sm:py-24 bg-white relative z-20 border-t border-border-brand-light font-body">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <h2 className="display-md text-primary font-bold text-center mb-8">
              Terms &amp; Conditions
            </h2>
            <div className="bg-surface rounded-xl border border-border-brand-light p-6 sm:p-8 space-y-4">
              {terms.map((term, i) => (
                <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-text-secondary leading-relaxed">
                  <span className="text-accent-dark font-bold text-base select-none mt-0.5">✓</span>
                  <span>{term}</span>
                </div>
              ))}
            </div>
            <p className="text-[10px] sm:text-xs text-text-muted text-center mt-6">
              If you have any questions regarding our billing terms or custom proforma invoices, feel free to contact us.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
