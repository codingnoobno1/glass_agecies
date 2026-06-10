export interface Category {
  id: string;
  label: string;
  icon: string;
  color: string;
  bgColor: string;
  badgeClass?: string;
  count: number;
  description: string;
}

export const categories: Category[] = [
  {
    id: "all",
    label: "All Products",
    icon: "Grid3X3",
    color: "#0A3D62",
    bgColor: "#EEF4FA",
    badgeClass: "bg-primary/10 text-primary",
    count: 61,
    description: "Complete range of ophthalmic instruments"
  },
  {
    id: "Slit Lamps & Microscopes",
    label: "Slit Lamps & Microscopes",
    icon: "Microscope",
    color: "#2563EB",
    bgColor: "#EFF6FF",
    badgeClass: "bg-blue-100 text-blue-800",
    count: 8,
    description: "Slit lamps, surgical microscopes, and imaging attachments"
  },
  {
    id: "Diagnostic Instruments",
    label: "Diagnostic Instruments",
    icon: "Eye",
    color: "#16A34A",
    bgColor: "#F0FDF4",
    badgeClass: "bg-green-100 text-green-800",
    count: 13,
    description: "Tonometers, ophthalmoscopes, retinoscopes, keratometers"
  },
  {
    id: "Refraction Equipment",
    label: "Refraction Equipment",
    icon: "Glasses",
    color: "#7C3AED",
    bgColor: "#F5F3FF",
    badgeClass: "bg-purple-100 text-purple-800",
    count: 9,
    description: "Trial sets, lensometers, auto-refractometers, synoptophore"
  },
  {
    id: "Vision Testing",
    label: "Vision Testing",
    icon: "ScanEye",
    color: "#D97706",
    bgColor: "#FFFBEB",
    badgeClass: "bg-amber-100 text-amber-800",
    count: 8,
    description: "Acuity charts, colour vision, drums, low vision"
  },
  {
    id: "Lenses & Accessories",
    label: "Lenses & Accessories",
    icon: "Aperture",
    color: "#0891B2",
    bgColor: "#ECFEFF",
    badgeClass: "bg-cyan-100 text-cyan-800",
    count: 12,
    description: "Aspheric lenses, beam splitters, adaptors, fiber optics"
  },
  {
    id: "Surgical & OT Equipment",
    label: "Surgical & OT Equipment",
    icon: "Stethoscope",
    color: "#DC2626",
    bgColor: "#FFF1F2",
    badgeClass: "bg-red-100 text-red-800",
    count: 11,
    description: "Cataract sets, cautery, OT tables, surgical accessories"
  }
];
