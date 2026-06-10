export interface Testimonial {
  id: number;
  name: string;
  title: string;
  hospital: string;
  rating: number;
  text: string;
  product: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Dr. Ramesh Sharma",
    title: "Senior Ophthalmologist",
    hospital: "City Eye Hospital, Chandigarh",
    rating: 5,
    text: "Glass Agencies has been our go-to supplier for over 8 years. The slit lamp quality is outstanding, and Nitin sir always ensures prompt delivery. ISO-certified quality at manufacturer-direct prices — unbeatable.",
    product: "Slit Lamp 5 Step"
  },
  {
    id: 2,
    name: "Dr. Priya Mehta",
    title: "Optometrist",
    hospital: "VisionCare Clinic, Delhi",
    rating: 5,
    text: "Ordered the Auto Refractometer and Digital Lensometer together. Both instruments are well-calibrated and accurate. The team was very helpful with setup support over the phone.",
    product: "Auto Refractometer + Keratometer"
  },
  {
    id: 3,
    name: "Dr. Anand Verma",
    title: "Head of Ophthalmology",
    hospital: "Regional Medical College, Rohtak",
    rating: 5,
    text: "We equipped our entire teaching OT with Glass Agencies' surgical microscope and cataract sets. Excellent build quality, ISO certified, and at a price point that respects our government hospital budget.",
    product: "Surgical Microscope Floor Stand with Camera & Screen"
  }
];
