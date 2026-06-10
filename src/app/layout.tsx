import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFAB from "@/components/shared/WhatsAppFAB";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Glass Agencies — Ophthalmic Instruments | Ambala, India",
    template: "%s | Glass Agencies",
  },
  description: "ISO & CE certified manufacturer of ophthalmic instruments. Slit lamps, surgical microscopes, ophthalmoscopes, trial sets, and 60+ more products. Direct manufacturer prices. Based in Ambala, India.",
  keywords: [
    "ophthalmic instruments India",
    "slit lamp price India",
    "buy ophthalmoscope",
    "ophthalmic equipment manufacturer Ambala",
    "eye testing instruments",
    "surgical microscope ophthalmology",
    "trial lens set India",
    "auto refractometer price India",
    "Glass Agencies Ambala",
  ],
  openGraph: {
    title: "Glass Agencies — Ophthalmic Instruments",
    description: "ISO certified manufacturer. 60+ ophthalmic products. Direct pricing.",
    url: "https://glassagencies.com",
    siteName: "Glass Agencies",
    locale: "en_IN",
    type: "website",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://glassagencies.com" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-surface text-text-brand">
        <a href="#main-content" className="skip-link font-body text-xs font-semibold">
          Skip to main content
        </a>
        <TopBar />
        <Navbar />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
        <WhatsAppFAB />
        <Toaster position="bottom-left" toastOptions={{ duration: 4000 }} />
      </body>
    </html>
  );
}
