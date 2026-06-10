export const formatPrice = (price: number): string =>
  `₹ ${Number(price).toLocaleString('en-IN')}`;

// WhatsApp enquiry link pre-filled with product name
export const whatsappLink = (productName = ""): string => {
  const msg = productName
    ? `Hello Glass Agencies, I am interested in *${productName}* and would like to know the price, availability, and delivery details. Please advise.`
    : `Hello Glass Agencies, I would like to enquire about your ophthalmic instruments.`;
  return `https://wa.me/919896807858?text=${encodeURIComponent(msg)}`;
};

// Email enquiry link
export const emailLink = (productName = ""): string => {
  const subject = productName
    ? `Enquiry: ${productName}`
    : `Product Enquiry — Glass Agencies`;
  const body = `Dear Glass Agencies,\n\nI am interested in: ${productName || '[product name]'}\n\nPlease share availability, delivery timeline, and any applicable discounts for bulk orders.\n\nThank you.`;
  return `mailto:glassagencies@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

// Slugify for URL generation
export const slugify = (str: string): string =>
  str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// Get category color config
export const getCategoryColor = (category: string): { bg: string; text: string } => {
  const map: Record<string, { bg: string; text: string }> = {
    "Slit Lamps & Microscopes":  { bg: "bg-blue-100",   text: "text-blue-800" },
    "Diagnostic Instruments":    { bg: "bg-green-100",  text: "text-green-800" },
    "Refraction Equipment":      { bg: "bg-purple-100", text: "text-purple-800" },
    "Vision Testing":            { bg: "bg-amber-100",  text: "text-amber-800" },
    "Lenses & Accessories":      { bg: "bg-cyan-100",   text: "text-cyan-800" },
    "Surgical & OT Equipment":   { bg: "bg-red-100",    text: "text-red-800" },
  };
  return map[category] || { bg: "bg-gray-100", text: "text-gray-800" };
};
export const getCategoryIcon = (category: string): string => {
  const map: Record<string, string> = {
    "Slit Lamps & Microscopes":  "Microscope",
    "Diagnostic Instruments":    "Eye",
    "Refraction Equipment":      "Glasses",
    "Vision Testing":            "ScanEye",
    "Lenses & Accessories":      "Aperture",
    "Surgical & OT Equipment":   "Stethoscope",
  };
  return map[category] || "Grid3X3";
};
export const getCategoryBadgeColor = (category: string): string => {
  const map: Record<string, string> = {
    "Slit Lamps & Microscopes":  "bg-blue-100 text-blue-800 border-blue-200",
    "Diagnostic Instruments":    "bg-green-100 text-green-800 border-green-200",
    "Refraction Equipment":      "bg-purple-100 text-purple-800 border-purple-200",
    "Vision Testing":            "bg-amber-100 text-amber-800 border-amber-200",
    "Lenses & Accessories":      "bg-cyan-100 text-cyan-800 border-cyan-200",
    "Surgical & OT Equipment":   "bg-red-100 text-red-800 border-red-200",
  };
  return map[category] || "bg-gray-100 text-gray-800 border-gray-200";
};
