"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";
import { Send, MessageSquare } from "lucide-react";
import { whatsappLink } from "@/lib/utils";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    org: "",
    phone: "",
    email: "",
    location: "",
    products: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.name || !formData.org || !formData.phone || !formData.location) {
      toast.error("Please fill in all required fields (*)");
      return;
    }

    toast.success("Opening your email client...");

    // Build mailto links
    const subject = `Enquiry from ${formData.name} (${formData.org})`;
    const body = `Dear Glass Agencies,

I would like to request a quote / enquire about your ophthalmic instruments.

Here are my details:
----------------------------------------
Name: ${formData.name}
Organisation / Hospital / Clinic: ${formData.org}
Phone Number: ${formData.phone}
Email Address: ${formData.email || "Not Provided"}
Location (City/State): ${formData.location}

Products Interested In:
${formData.products || "General Enquiry"}

Message / Requirements:
${formData.message || "None"}
----------------------------------------

Looking forward to your response.

Thank you.`;

    const mailtoUrl = `mailto:glassagencies@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open email client
    window.location.href = mailtoUrl;
    
    setSubmitted(true);
  };

  return (
    <div className="bg-white border border-border-brand-light rounded-2xl p-6 sm:p-8 shadow-sm font-body">
      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <h3 className="heading-md text-primary mb-2">Send an Enquiry</h3>
          <p className="text-xs text-text-secondary mb-6 leading-relaxed">
            Fill out the form below. On submission, we will configure an email draft to `glassagencies@gmail.com`.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-bold text-text-secondary uppercase mb-1">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Dr. Rajesh Kumar"
                className="w-full text-sm py-2.5 px-3 bg-surface border border-border-brand-light rounded-lg focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
              />
            </div>

            {/* Organisation */}
            <div>
              <label htmlFor="org" className="block text-xs font-bold text-text-secondary uppercase mb-1">
                Hospital / Clinic / Org *
              </label>
              <input
                type="text"
                id="org"
                name="org"
                required
                value={formData.org}
                onChange={handleChange}
                placeholder="Arogya Eye Hospital"
                className="w-full text-sm py-2.5 px-3 bg-surface border border-border-brand-light rounded-lg focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-xs font-bold text-text-secondary uppercase mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="9896807858"
                className="w-full text-sm py-2.5 px-3 bg-surface border border-border-brand-light rounded-lg focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-text-secondary uppercase mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="rajesh@example.com"
                className="w-full text-sm py-2.5 px-3 bg-surface border border-border-brand-light rounded-lg focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label htmlFor="location" className="block text-xs font-bold text-text-secondary uppercase mb-1">
              City &amp; State *
            </label>
            <input
              type="text"
              id="location"
              name="location"
              required
              value={formData.location}
              onChange={handleChange}
              placeholder="Ambala, Haryana"
              className="w-full text-sm py-2.5 px-3 bg-surface border border-border-brand-light rounded-lg focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
            />
          </div>

          {/* Products of Interest */}
          <div>
            <label htmlFor="products" className="block text-xs font-bold text-text-secondary uppercase mb-1">
              Products Interested In
            </label>
            <textarea
              id="products"
              name="products"
              rows={2}
              value={formData.products}
              onChange={handleChange}
              placeholder="e.g. Slit Lamp 5 Step, Trial Lens Kit, Schiotz Tonometer..."
              className="w-full text-sm py-2.5 px-3 bg-surface border border-border-brand-light rounded-lg focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-xs font-bold text-text-secondary uppercase mb-1">
              Message / Requirements Details
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Describe your requirements, quantity details, custom invoicing needs..."
              className="w-full text-sm py-2.5 px-3 bg-surface border border-border-brand-light rounded-lg focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 bg-primary hover:bg-primary-mid text-white font-semibold rounded-lg shadow-sm transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Create Email Enquiry Draft
          </button>
        </form>
      ) : (
        <div className="text-center py-10">
          <svg
            className="w-16 h-16 text-green-500 mx-auto mb-4 animate-bounce"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          <h3 className="heading-md text-primary mb-2">Email Client Initiated</h3>
          <p className="text-xs sm:text-sm text-text-secondary max-w-md mx-auto mb-8 leading-relaxed">
            Your email draft should now be open in your email client. If it didn&apos;t open automatically, please send your enquiry details to **glassagencies@gmail.com** or chat with us on WhatsApp.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-sm mx-auto">
            <a
              href={whatsappLink(`Form Enquiry: Hello Glass Agencies, my name is ${formData.name} from ${formData.org} in ${formData.location}. I'm interested in ${formData.products || "your clinical products"}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-whatsapp hover:bg-whatsapp-dark text-white font-semibold rounded-lg transition-colors text-center"
            >
              <MessageSquare className="w-5 h-5 fill-current" />
              Chat on WhatsApp
            </a>
            <button
              onClick={() => setSubmitted(false)}
              className="w-full py-3 px-6 border border-primary text-primary hover:bg-surface font-semibold rounded-lg transition-colors"
            >
              Send Another Quote
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
