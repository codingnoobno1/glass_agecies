# GLASS AGENCIES — COMPLETE WEBSITE BUILD PROMPT FOR CLAUDE CODE
## Ophthalmic Instruments Manufacturer & Supplier — Ambala, India

---

> **HOW TO USE THIS PROMPT IN CLAUDE CODE:**
> Open your terminal, navigate to your projects folder, run `claude` to start Claude Code,
> then paste this entire document as your first message. Claude Code will scaffold and build
> the entire website from scratch.

---

## ═══════════════════════════════════════════
## SECTION 1: PROJECT OVERVIEW
## ═══════════════════════════════════════════

Build a complete, production-ready, multi-page website for **Glass Agencies** — an ISO & CE certified manufacturer and supplier of ophthalmic (eye care) instruments based in Ambala Cantt, Haryana, India. The website serves as:

1. A **product catalogue** with all 61 instruments and prices
2. A **trust-building brand presence** for doctors, hospitals, and clinics
3. A **lead generation machine** via WhatsApp, phone, and email enquiries
4. An **SEO-optimised** presence for searches like "ophthalmic instruments India", "slit lamp price India", "buy ophthalmoscope Ambala"

**Target audience**: Ophthalmologists, Optometrists, Eye Hospitals, Eye Clinics, Medical Colleges across India.

**Primary conversion action**: WhatsApp enquiry or phone call to Nitin Chopra (9896807858).

---

## ═══════════════════════════════════════════
## SECTION 2: TECH STACK
## ═══════════════════════════════════════════

```bash
# Initialise the project exactly like this:
npx create-next-app@latest glass-agencies \
  --typescript=false \
  --tailwind \
  --eslint \
  --app \
  --src-dir=false \
  --import-alias="@/*"

cd glass-agencies
npm install framer-motion lucide-react react-hot-toast
```

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom CSS variables
- **Animations**: Framer Motion — scroll reveals, hover states, hero animation
- **Icons**: Lucide React
- **Notifications**: react-hot-toast (for form submissions, clipboard copy etc.)
- **Fonts**: Google Fonts via `next/font/google`
  - `Playfair_Display` — display/hero headings (authoritative, premium medical feel)
  - `Inter` — body, UI, prices, labels
- **Deployment-ready**: Vercel (zero config with Next.js)
- **No backend / database needed** — all static data, contacts via WhatsApp deeplinks + mailto

---

## ═══════════════════════════════════════════
## SECTION 3: DESIGN SYSTEM
## ═══════════════════════════════════════════

### 3.1 Color Palette

Define all colors as CSS variables in `globals.css`:

```css
:root {
  /* Primary — Deep medical navy: trust, precision, clinical authority */
  --primary:        #0A3D62;
  --primary-mid:    #1A5F8A;
  --primary-light:  #2182B8;

  /* Accent — Clear optical cyan: light, clarity, optics, vision */
  --accent:         #00B4D8;
  --accent-light:   #90E0EF;
  --accent-dark:    #0096C7;

  /* Warm — Human warmth, approachability, CTAs */
  --warm:           #F4A261;
  --warm-dark:      #E76F2E;

  /* Success / WhatsApp */
  --whatsapp:       #25D366;
  --whatsapp-dark:  #128C4A;

  /* Surfaces */
  --bg:             #F8FAFD;
  --bg-alt:         #EEF4FA;
  --card:           #FFFFFF;
  --border:         #D0DDE8;
  --border-light:   #E8F0F7;

  /* Text */
  --text:           #0D1B2A;
  --text-secondary: #4A6278;
  --text-muted:     #8A9BAD;
  --text-inverse:   #FFFFFF;

  /* Category badge colors */
  --cat-slit:       #2563EB;  /* Blue */
  --cat-diag:       #16A34A;  /* Green */
  --cat-refr:       #7C3AED;  /* Purple */
  --cat-vis:        #D97706;  /* Amber */
  --cat-lens:       #0891B2;  /* Cyan */
  --cat-surg:       #DC2626;  /* Red */
}
```

### 3.2 Typography Scale

```css
/* In globals.css */
.display-xl  { font-family: 'Playfair Display', serif; font-size: clamp(2.5rem, 6vw, 5rem); font-weight: 700; line-height: 1.1; }
.display-lg  { font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4vw, 3.5rem); font-weight: 700; line-height: 1.15; }
.display-md  { font-family: 'Playfair Display', serif; font-size: clamp(1.5rem, 3vw, 2.25rem); font-weight: 600; line-height: 1.2; }
.heading-lg  { font-family: 'Inter', sans-serif; font-size: 1.5rem; font-weight: 700; }
.heading-md  { font-family: 'Inter', sans-serif; font-size: 1.25rem; font-weight: 600; }
.body-lg     { font-family: 'Inter', sans-serif; font-size: 1.125rem; font-weight: 400; line-height: 1.7; }
.body-md     { font-family: 'Inter', sans-serif; font-size: 1rem; font-weight: 400; line-height: 1.65; }
.label       { font-family: 'Inter', sans-serif; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; }
.price       { font-family: 'Inter', sans-serif; font-weight: 700; font-variant-numeric: tabular-nums; }
```

### 3.3 Signature Visual Element — "Iris Pattern"

The hero section uses an **animated SVG iris/lens cross-section** — concentric ellipses with subtle radial "spoke" lines, rendered at very low opacity (5–8%) as a full-bleed background layer. It slowly rotates (40s loop, ease-in-out). This ties every hero section directly to ophthalmology without being literal or cliché. Build this as `<IrisBackground />` component.

### 3.4 Component Tokens

```
border-radius card:     0.75rem (12px)
border-radius button:   0.5rem (8px)
border-radius badge:    9999px (pill)
box-shadow card:        0 2px 16px rgba(10,61,98,0.08)
box-shadow card hover:  0 8px 32px rgba(10,61,98,0.15)
transition:             all 0.2s ease
```

---

## ═══════════════════════════════════════════
## SECTION 4: COMPLETE FILE STRUCTURE
## ═══════════════════════════════════════════

```
glass-agencies/
├── app/
│   ├── layout.js                    ← Root layout: fonts, navbar, footer, toast provider
│   ├── page.js                      ← Home page
│   ├── globals.css                  ← CSS vars, base reset, utility classes
│   ├── products/
│   │   ├── page.js                  ← Full catalogue with search + filter
│   │   └── [id]/
│   │       └── page.js              ← Product detail page
│   ├── about/
│   │   └── page.js                  ← About, certifications, team, terms
│   ├── contact/
│   │   └── page.js                  ← Contact form, map, WhatsApp, phone
│   ├── sitemap.js                   ← Auto-generated sitemap for SEO
│   └── not-found.js                 ← 404 page
│
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx               ← Sticky navbar with glassmorphism scroll effect
│   │   ├── Footer.jsx               ← Full footer with links, certifications, info
│   │   └── TopBar.jsx               ← Top announcement bar (phone, email, certifications)
│   ├── ui/
│   │   ├── Button.jsx               ← Reusable button (variants: primary, secondary, ghost, whatsapp)
│   │   ├── Badge.jsx                ← Category badge with color mapping
│   │   ├── PriceTag.jsx             ← Price display with GST note
│   │   ├── SectionHeader.jsx        ← Section title + subtitle + optional eyebrow label
│   │   ├── Toast.jsx                ← Toast notification wrapper
│   │   └── ScrollReveal.jsx         ← Framer Motion scroll-triggered fade-in wrapper
│   ├── home/
│   │   ├── HeroSection.jsx          ← Hero with IrisBackground + CTAs
│   │   ├── CategoryGrid.jsx         ← 6 category cards
│   │   ├── FeaturedProducts.jsx     ← 8 featured product cards
│   │   ├── WhyChooseUs.jsx          ← 4 USP columns
│   │   ├── StatsBar.jsx             ← 4 animated number stats
│   │   ├── TestimonialsSection.jsx  ← 3 doctor testimonials (static)
│   │   ├── ProcessSection.jsx       ← How to order: 4-step process
│   │   └── CTABanner.jsx            ← Full-width enquiry CTA
│   ├── products/
│   │   ├── ProductCard.jsx          ← Grid card: name, badge, price, enquire button
│   │   ├── ProductGrid.jsx          ← Grid container with filter logic
│   │   ├── FilterBar.jsx            ← Category tabs + search + sort
│   │   ├── ProductDetail.jsx        ← Detail page layout
│   │   └── RelatedProducts.jsx      ← 3 cards from same category
│   ├── contact/
│   │   ├── ContactForm.jsx          ← Full enquiry form with mailto submit
│   │   ├── ContactInfoCard.jsx      ← Address, phone, email card
│   │   └── MapEmbed.jsx             ← Google Maps iframe embed
│   └── shared/
│       ├── IrisBackground.jsx       ← Animated SVG signature element
│       ├── WhatsAppFAB.jsx          ← Floating WhatsApp button (bottom-right)
│       ├── CertificationsRow.jsx    ← ISO / CE / D&B badge strip
│       └── BreadCrumb.jsx           ← Navigation breadcrumb
│
├── data/
│   ├── products.js                  ← All 61 products with full metadata
│   ├── categories.js                ← Category definitions with colors/icons
│   └── testimonials.js             ← Static testimonial data
│
├── lib/
│   └── utils.js                     ← formatPrice, whatsappLink, emailLink, slugify
│
├── public/
│   ├── logo.svg                     ← Eye lens SVG logo
│   ├── og-image.png                 ← Open Graph image for social sharing
│   └── icons/                       ← Category SVG icons
│
├── tailwind.config.js               ← Extended with brand colors
└── package.json
```

---

## ═══════════════════════════════════════════
## SECTION 5: ALL DATA FILES
## ═══════════════════════════════════════════

### 5.1 `/data/products.js` — All 61 Products (prices +7%)

```js
export const products = [

  // ── LENSES & ACCESSORIES ─────────────────────────────────────
  {
    id: 1,
    slug: "aspheric-lens-20d-28d-60d-78d-90d",
    name: "Aspheric Lens 20D / 28D / 60D / 78D / 90D",
    category: "Lenses & Accessories",
    price: 1070,
    featured: false,
    description: "High-quality aspheric lenses for indirect ophthalmoscopy and slit lamp biomicroscopy. Available in 20D, 28D, 60D, 78D, and 90D powers. Anti-reflection coated for superior image quality.",
    uses: "Fundus examination, vitreoretinal surgery assistance, indirect ophthalmoscopy",
    tags: ["lens", "aspheric", "fundus", "indirect ophthalmoscopy"]
  },
  {
    id: 2,
    slug: "volk-aspheric-lens-20d",
    name: "VOLK Aspheric Lens 20D",
    category: "Lenses & Accessories",
    price: 25680,
    featured: false,
    description: "Genuine VOLK 20D aspheric lens offering wide-field, high-resolution retinal imaging. Industry gold standard for peripheral fundus examination.",
    uses: "Peripheral fundus examination, retinal screening",
    tags: ["volk", "lens", "20D", "premium"]
  },
  {
    id: 3,
    slug: "volk-aspheric-lens-78d-90d",
    name: "VOLK Aspheric Lens 78D / 90D",
    category: "Lenses & Accessories",
    price: 33544,
    featured: true,
    description: "Genuine VOLK 78D/90D aspheric lenses — the preferred choice of retinal specialists worldwide for slit lamp biomicroscopy and fundus examination.",
    uses: "Slit lamp fundus exam, macular assessment, optic disc evaluation",
    tags: ["volk", "lens", "78D", "90D", "premium", "retina"]
  },
  {
    id: 4,
    slug: "gonioscope-mirror",
    name: "One / Two / Three / Four Mirror Gonioscope",
    category: "Lenses & Accessories",
    price: 1284,
    featured: false,
    description: "Precision ground gonioscopy lenses for anterior chamber angle evaluation. Available in 1, 2, 3, and 4-mirror configurations for comprehensive gonioscopy.",
    uses: "Gonioscopy, angle-closure glaucoma assessment, anterior chamber examination",
    tags: ["gonioscope", "glaucoma", "anterior chamber"]
  },
  {
    id: 44,
    slug: "beam-splitter-c-mount",
    name: "Beam Splitter with C Mount for Slit Lamp / Microscope",
    category: "Lenses & Accessories",
    price: 13375,
    featured: false,
    description: "High-performance beam splitter with C-mount adapter. Allows simultaneous viewing and image/video capture without compromising observation quality.",
    uses: "Documentation, teaching, surgical recording",
    tags: ["beam splitter", "camera", "documentation", "C-mount"]
  },
  {
    id: 45,
    slug: "beam-splitter-mobile-fine-focus",
    name: "Beam Splitter for Mobile Recording with Fine Focus",
    category: "Lenses & Accessories",
    price: 15515,
    featured: false,
    description: "Specially designed beam splitter for smartphone-based recording with a fine-focus adjustment ring for crystal-clear mobile photography and video.",
    uses: "Mobile documentation, telemedicine, patient records",
    tags: ["beam splitter", "mobile", "phone", "recording"]
  },
  {
    id: 46,
    slug: "beam-splitter-double-sided",
    name: "Beam Splitter Double Sided",
    category: "Lenses & Accessories",
    price: 21400,
    featured: false,
    description: "Double-sided beam splitter for dual simultaneous output — ideal for teaching, second-observer setups, and dual-camera documentation.",
    uses: "Teaching, dual camera, research documentation",
    tags: ["beam splitter", "double", "teaching"]
  },
  {
    id: 47,
    slug: "endoport-beam-splitter",
    name: "Endoport Type Beam Splitter",
    category: "Lenses & Accessories",
    price: 13910,
    featured: false,
    description: "Endoport-style beam splitter for specialized ophthalmic imaging configurations. Precision coated optics ensure maximum light transmission.",
    uses: "Specialized imaging, endoscopy-style documentation",
    tags: ["beam splitter", "endoport"]
  },
  {
    id: 48,
    slug: "dslr-camera-adaptor",
    name: "DSLR Camera Adaptor",
    category: "Lenses & Accessories",
    price: 3745,
    featured: false,
    description: "Universal DSLR camera adaptor compatible with major slit lamp and microscope brands. Enables high-resolution DSLR photography through ophthalmic instruments.",
    uses: "High-resolution photography, clinical documentation",
    tags: ["DSLR", "camera", "adaptor", "photography"]
  },
  {
    id: 49,
    slug: "fiber-optic-light-source",
    name: "Fiber Optic Light Source",
    category: "Lenses & Accessories",
    price: 5885,
    featured: false,
    description: "High-intensity fiber optic light source with adjustable brightness control. Provides cool, shadow-free illumination for ophthalmic procedures and examinations.",
    uses: "Surgical illumination, examination lighting",
    tags: ["fiber optic", "light source", "illumination"]
  },
  {
    id: 50,
    slug: "fiber-optic-cable",
    name: "Fiber Optic Cable",
    category: "Lenses & Accessories",
    price: 4280,
    featured: false,
    description: "Durable fiber optic cable with high light-transmission efficiency. Compatible with standard fiber optic light sources.",
    uses: "Light transmission, surgical and examination lighting",
    tags: ["fiber optic", "cable"]
  },
  {
    id: 29,
    slug: "mobile-phone-adaptor-slit-lamp",
    name: "Mobile Phone Adaptor for Slit Lamp / Microscope",
    category: "Lenses & Accessories",
    price: 3745,
    featured: false,
    description: "Universal smartphone adaptor that clips onto slit lamps and microscopes. Captures high-quality photos and videos for patient records and telemedicine.",
    uses: "Mobile photography, telemedicine, patient records",
    tags: ["mobile", "adaptor", "slit lamp", "smartphone"]
  },

  // ── DIAGNOSTIC INSTRUMENTS ───────────────────────────────────
  {
    id: 5,
    slug: "schiotz-tonometer",
    name: "Schiotz Tonometer",
    category: "Diagnostic Instruments",
    price: 1605,
    featured: false,
    description: "Classic Schiotz indentation tonometer for intraocular pressure measurement. Comes with calibration chart and multiple weights. Reliable, easy to use.",
    uses: "Intraocular pressure measurement, glaucoma screening",
    tags: ["tonometer", "IOP", "glaucoma", "pressure"]
  },
  {
    id: 6,
    slug: "prism-bar",
    name: "Prism Bar Horizontal + Vertical or Loose",
    category: "Diagnostic Instruments",
    price: 1605,
    featured: false,
    description: "Calibrated prism bar set for measuring ocular deviations. Available in horizontal, vertical, or loose prism configurations.",
    uses: "Strabismus assessment, prism prescription measurement",
    tags: ["prism", "strabismus", "deviation", "squint"]
  },
  {
    id: 7,
    slug: "streak-retinoscope-heine",
    name: "Streak Retinoscope Heine Type",
    category: "Diagnostic Instruments",
    price: 4280,
    featured: false,
    description: "High-quality Heine-style streak retinoscope with bright, focused streak beam. Ergonomic handle design for comfortable extended use during refraction.",
    uses: "Objective refraction, refractive error assessment",
    tags: ["retinoscope", "streak", "refraction", "heine"]
  },
  {
    id: 8,
    slug: "streak-retinoscope-cell",
    name: "Streak Retinoscope Cell Operated",
    category: "Diagnostic Instruments",
    price: 1070,
    featured: false,
    description: "Reliable cell-operated streak retinoscope for routine refractive examinations. Compact and lightweight for easy handling.",
    uses: "Objective refraction",
    tags: ["retinoscope", "cell", "battery"]
  },
  {
    id: 9,
    slug: "streak-retinoscope-rechargeable",
    name: "Streak Retinoscope with Rechargeable Battery",
    category: "Diagnostic Instruments",
    price: 1819,
    featured: false,
    description: "Convenient rechargeable streak retinoscope. Long battery life eliminates the need for frequent battery replacements.",
    uses: "Objective refraction, high-volume clinics",
    tags: ["retinoscope", "rechargeable", "cordless"]
  },
  {
    id: 10,
    slug: "streak-retinoscope-professional",
    name: "Streak Retinoscope Professional (Cell + Rechargeable)",
    category: "Diagnostic Instruments",
    price: 3210,
    featured: false,
    description: "Versatile professional retinoscope that accepts both standard cells and rechargeable battery packs. Best of both worlds — reliability and convenience.",
    uses: "Objective refraction, professional clinics",
    tags: ["retinoscope", "professional", "dual power"]
  },
  {
    id: 11,
    slug: "direct-ophthalmoscope",
    name: "Direct Ophthalmoscope",
    category: "Diagnostic Instruments",
    price: 3745,
    featured: false,
    description: "Precision direct ophthalmoscope with multiple apertures, filters, and fixation targets. Clear optics with a wide field of view for retinal examination.",
    uses: "Fundus examination, optic disc evaluation, diabetic retinopathy screening",
    tags: ["ophthalmoscope", "direct", "fundus", "retina"]
  },
  {
    id: 12,
    slug: "indirect-ophthalmoscope",
    name: "Indirect Ophthalmoscope",
    category: "Diagnostic Instruments",
    price: 5885,
    featured: true,
    description: "Binocular indirect ophthalmoscope for wide-field stereoscopic fundus examination. Bright halogen illumination with adjustable intensity.",
    uses: "Wide-field fundus examination, retinal detachment, peripheral retina assessment",
    tags: ["ophthalmoscope", "indirect", "binocular", "fundus"]
  },
  {
    id: 13,
    slug: "indirect-ophthalmoscope-heine",
    name: "Indirect Ophthalmoscope Heine Type",
    category: "Diagnostic Instruments",
    price: 8025,
    featured: false,
    description: "Premium Heine-style binocular indirect ophthalmoscope with superior optics, ergonomic headband, and bright LED illumination for exceptional fundus views.",
    uses: "Wide-field retinal examination, surgical assistance",
    tags: ["ophthalmoscope", "indirect", "heine", "premium", "LED"]
  },
  {
    id: 14,
    slug: "applanation-tonometer",
    name: "Applanation Tonometer",
    category: "Diagnostic Instruments",
    price: 35310,
    featured: true,
    description: "Goldmann-type applanation tonometer for accurate IOP measurement. Gold standard for glaucoma diagnosis and monitoring. Attaches to any standard slit lamp.",
    uses: "IOP measurement, glaucoma diagnosis and monitoring",
    tags: ["tonometer", "applanation", "goldmann", "glaucoma", "IOP"]
  },
  {
    id: 15,
    slug: "keratometer",
    name: "Keratometer",
    category: "Diagnostic Instruments",
    price: 18190,
    featured: false,
    description: "Manual keratometer for precise corneal curvature measurements. Essential for contact lens fitting and pre-operative IOL power calculations.",
    uses: "Corneal curvature, contact lens fitting, IOL calculation, astigmatism assessment",
    tags: ["keratometer", "cornea", "IOL", "contact lens"]
  },
  {
    id: 42,
    slug: "pd-meter-digital",
    name: "PD Meter Digital",
    category: "Diagnostic Instruments",
    price: 7490,
    featured: false,
    description: "Digital pupillary distance meter for fast, accurate PD measurement. Essential for spectacle dispensing and optical lab work.",
    uses: "PD measurement, spectacle dispensing, optical fitting",
    tags: ["PD meter", "pupillary distance", "optometry"]
  },
  {
    id: 43,
    slug: "raf-ruler",
    name: "Raf Ruler",
    category: "Diagnostic Instruments",
    price: 1712,
    featured: false,
    description: "RAF (Royal Air Force) ruler for near point of convergence and accommodation measurement. Standard tool for binocular vision assessment.",
    uses: "Convergence assessment, accommodation testing, binocular vision",
    tags: ["RAF ruler", "convergence", "accommodation", "binocular"]
  },

  // ── REFRACTION EQUIPMENT ─────────────────────────────────────
  {
    id: 16,
    slug: "auto-refractometer-keratometer",
    name: "Auto Refractometer + Keratometer",
    category: "Refraction Equipment",
    price: 176550,
    featured: true,
    description: "Combined auto-refractometer and keratometer for rapid, accurate objective refraction and corneal measurements. Large touchscreen display, auto-alignment, and Bluetooth data transfer.",
    uses: "Objective refraction, corneal curvature, IOL calculation, pre-operative assessment",
    tags: ["auto refractometer", "keratometer", "combined", "digital", "premium"]
  },
  {
    id: 17,
    slug: "auto-refractometer",
    name: "Auto Refractometer",
    category: "Refraction Equipment",
    price: 149800,
    featured: true,
    description: "Advanced auto-refractometer providing fast, repeatable measurements of sphere, cylinder, and axis. Large display with auto-alignment for high-volume clinics.",
    uses: "Objective refraction, refractive screening, pre-prescription baseline",
    tags: ["auto refractometer", "digital", "objective refraction"]
  },
  {
    id: 30,
    slug: "trial-lens-kit",
    name: "Trial Lens Kit",
    category: "Refraction Equipment",
    price: 3424,
    featured: false,
    description: "Complete trial lens set with spherical, cylindrical, and prismatic lenses. Housed in a durable case. Essential for every refractive practice.",
    uses: "Subjective refraction, spectacle prescription",
    tags: ["trial lens", "refraction", "kit", "spectacle"]
  },
  {
    id: 31,
    slug: "trial-set-half",
    name: "Trial Set Half",
    category: "Refraction Equipment",
    price: 2675,
    featured: false,
    description: "Half trial lens set — a practical, space-saving refraction kit for smaller clinics and mobile ophthalmology.",
    uses: "Basic refraction, mobile clinics",
    tags: ["trial lens", "half set", "portable"]
  },
  {
    id: 32,
    slug: "trial-frame",
    name: "Trial Frame",
    category: "Refraction Equipment",
    price: 214,
    featured: false,
    description: "Adjustable metal trial frame for subjective refraction. Lightweight, durable, fully adjustable PD and vertex distance.",
    uses: "Subjective refraction, trial lens testing",
    tags: ["trial frame", "refraction", "spectacle trial"]
  },
  {
    id: 33,
    slug: "lensometer-manual",
    name: "Lensometer Manual (Double Target Cross & Carona)",
    category: "Refraction Equipment",
    price: 10165,
    featured: false,
    description: "Manual lensometer (vertometer) with double target cross and corona reticle. Measures sphere, cylinder, axis, prism, and UV cut of spectacle lenses.",
    uses: "Spectacle verification, lens power measurement, dispensing",
    tags: ["lensometer", "vertometer", "manual", "spectacle"]
  },
  {
    id: 34,
    slug: "digital-lensometer",
    name: "Digital Lensometer",
    category: "Refraction Equipment",
    price: 67410,
    featured: true,
    description: "Auto-digital lensometer with large LCD display. Measures sphere, cylinder, axis, prism, ADD power, UV transmittance, and PD. Fast, accurate, with memory storage.",
    uses: "High-volume dispensing, optical labs, lens verification",
    tags: ["lensometer", "digital", "auto", "optical lab"]
  },
  {
    id: 35,
    slug: "synoptophore",
    name: "Synoptophore with Accessories",
    category: "Refraction Equipment",
    price: 35310,
    featured: true,
    description: "Full synoptophore (major amblyoscope) with complete set of slides for assessing and treating binocular vision anomalies, amblyopia, and strabismus.",
    uses: "Strabismus assessment, amblyopia treatment, binocular vision therapy",
    tags: ["synoptophore", "amblyoscope", "strabismus", "binocular vision"]
  },
  {
    id: 59,
    slug: "ophthalmic-refraction-chair-unit",
    name: "Ophthalmic Refraction Chair Unit",
    category: "Refraction Equipment",
    price: 74900,
    featured: true,
    description: "Complete ophthalmic refraction unit — motorized chair with adjustable headrest, integrated instrument stand, and chin-rest assembly. Professional clinic setup.",
    uses: "Complete refraction workstation, clinic setup, patient examination",
    tags: ["refraction unit", "chair", "clinic", "workstation"]
  },

  // ── SLIT LAMPS & MICROSCOPES ─────────────────────────────────
  {
    id: 20,
    slug: "slit-lamp-2-step",
    name: "Slit Lamp 2 Step",
    category: "Slit Lamps & Microscopes",
    price: 27285,
    featured: false,
    description: "Entry-level 2-step slit lamp with coaxial illumination and observation system. Clear optics for routine anterior segment examination. Compact and reliable.",
    uses: "Anterior segment examination, corneal evaluation, basic eye examination",
    tags: ["slit lamp", "2 step", "anterior segment"]
  },
  {
    id: 21,
    slug: "slit-lamp-3-step",
    name: "Slit Lamp 3 Step",
    category: "Slit Lamps & Microscopes",
    price: 39055,
    featured: false,
    description: "3-step slit lamp with enhanced magnification range and superior illumination. Ideal for general ophthalmology and optometry practices.",
    uses: "Anterior and posterior segment examination, contact lens fitting",
    tags: ["slit lamp", "3 step", "general practice"]
  },
  {
    id: 22,
    slug: "slit-lamp-5-step",
    name: "Slit Lamp 5 Step",
    category: "Slit Lamps & Microscopes",
    price: 44940,
    featured: true,
    description: "Professional 5-step slit lamp with wide magnification range (5x–40x), Haag-Streit style optics, and smooth motorised movements. For high-demand clinical use.",
    uses: "Comprehensive eye examination, glaucoma, retinal assessment with lenses",
    tags: ["slit lamp", "5 step", "professional", "haag streit style"]
  },
  {
    id: 23,
    slug: "slit-lamp-3-step-beam-splitter-camera",
    name: "Slit Lamp 3 Step with Beam Splitter & Camera",
    category: "Slit Lamps & Microscopes",
    price: 57245,
    featured: false,
    description: "3-step slit lamp with integrated beam splitter and HD camera for real-time documentation and teaching. Simultaneous live view and recording capability.",
    uses: "Documentation, teaching, anterior segment photography",
    tags: ["slit lamp", "camera", "documentation", "teaching"]
  },
  {
    id: 24,
    slug: "slit-lamp-5-step-beam-splitter-camera",
    name: "Slit Lamp 5 Step with Beam Splitter & Camera",
    category: "Slit Lamps & Microscopes",
    price: 63130,
    featured: true,
    description: "Top-of-range 5-step slit lamp with beam splitter and HD camera system. Complete documentation solution for busy clinics and teaching hospitals.",
    uses: "Full documentation suite, teaching hospitals, specialist clinics",
    tags: ["slit lamp", "5 step", "camera", "beam splitter", "premium"]
  },
  {
    id: 25,
    slug: "surgical-microscope-wall-mounted",
    name: "Surgical Microscope 5 Step Wall Mounted",
    category: "Slit Lamps & Microscopes",
    price: 64200,
    featured: false,
    description: "5-step surgical microscope on wall-mounted arm. Space-saving design for smaller OTs. Coaxial illumination, high-resolution optics, smooth zoom control.",
    uses: "Ocular surgery, cataract surgery, anterior segment surgery",
    tags: ["surgical microscope", "wall mounted", "OT", "surgery"]
  },
  {
    id: 26,
    slug: "surgical-microscope-floor-stand",
    name: "Surgical Microscope 5 Step Floor Stand",
    category: "Slit Lamps & Microscopes",
    price: 74900,
    featured: true,
    description: "5-step surgical microscope on heavy-duty floor stand with 360° mobility. Counterbalanced arm for effortless positioning during surgery.",
    uses: "All ophthalmic surgeries, flexible OT positioning",
    tags: ["surgical microscope", "floor stand", "mobile", "surgery"]
  },
  {
    id: 27,
    slug: "surgical-microscope-camera-screen",
    name: "Surgical Microscope 5 Step Floor Stand with Camera & Screen",
    category: "Slit Lamps & Microscopes",
    price: 112350,
    featured: true,
    description: "Complete surgical suite: 5-step floor-stand microscope with integrated HD camera and monitor. Allows assistant and observers live surgical view. Ideal for teaching.",
    uses: "Teaching OTs, surgical documentation, live-stream surgery",
    tags: ["surgical microscope", "camera", "screen", "teaching", "premium"]
  },

  // ── VISION TESTING ───────────────────────────────────────────
  {
    id: 36,
    slug: "ishihara-book",
    name: "Ishihara Book 14 / 24 / 38 Plates",
    category: "Vision Testing",
    price: 749,
    featured: false,
    description: "Ishihara colour vision test book — the international gold standard for colour vision deficiency screening. Available in 14, 24, and 38-plate editions.",
    uses: "Colour vision deficiency screening, occupational assessment",
    tags: ["ishihara", "colour vision", "colour blindness", "screening"]
  },
  {
    id: 37,
    slug: "near-vision-drum",
    name: "Near Vision Drum",
    category: "Vision Testing",
    price: 535,
    featured: false,
    description: "Rotating near vision drum with multiple near test types. Tests N-notation visual acuity, Jaeger notation, and reading ability at near.",
    uses: "Near vision assessment, reading glasses prescription",
    tags: ["near vision", "drum", "reading", "near acuity"]
  },
  {
    id: 38,
    slug: "eye-testing-drum-4-side",
    name: "Eye Testing Drum 4 Side Wall Hanging",
    category: "Vision Testing",
    price: 1284,
    featured: false,
    description: "4-sided rotating optotype drum for distance visual acuity. Mounts on wall, rotates to present Snellen letters, numbers, tumbling E, and Landolt C.",
    uses: "Distance visual acuity, paediatric testing, illiterate patients",
    tags: ["optotype drum", "Snellen", "visual acuity", "wall hanging"]
  },
  {
    id: 39,
    slug: "led-visual-acuity-chart",
    name: "LED Visual Acuity Chart",
    category: "Vision Testing",
    price: 13375,
    featured: false,
    description: "Illuminated LED visual acuity chart with multiple optotype lines, uniform luminance, and software control. Reduces examiner bias with randomised letter presentation.",
    uses: "Distance visual acuity, refraction endpoint, legal vision testing",
    tags: ["LED chart", "visual acuity", "Snellen", "illuminated"]
  },
  {
    id: 40,
    slug: "led-eye-testing-chart-wall",
    name: "LED Eye Testing Chart Wall Hanging",
    category: "Vision Testing",
    price: 1605,
    featured: false,
    description: "Wall-mounted LED-illuminated Snellen chart for standard distance visual acuity testing. Energy-efficient, bright, and uniform illumination.",
    uses: "Distance visual acuity, standard clinic testing",
    tags: ["Snellen chart", "LED", "wall hanging", "visual acuity"]
  },
  {
    id: 41,
    slug: "software-led-visual-acuity-chart",
    name: "Software for LED Visual Acuity Chart",
    category: "Vision Testing",
    price: 8560,
    featured: false,
    description: "Control software for LED visual acuity charts — remote presentation, randomised lines, size control, logMAR scoring, and patient data recording.",
    uses: "Chart control, randomised testing, logMAR recording",
    tags: ["software", "LED chart", "logMAR", "randomised"]
  },
  {
    id: 56,
    slug: "cam-low-vision-stimulator",
    name: "Cam Low Vision Stimulator",
    category: "Vision Testing",
    price: 4815,
    featured: false,
    description: "CAM (Cambridge) low vision stimulator for amblyopia treatment in children. Rotating grating patterns provide visual stimulation to the amblyopic eye.",
    uses: "Amblyopia treatment, paediatric ophthalmology",
    tags: ["CAM", "amblyopia", "low vision", "paediatric"]
  },
  {
    id: 57,
    slug: "edridge-green-lantern",
    name: "Edridge Green Colour Perception Lantern",
    category: "Vision Testing",
    price: 5885,
    featured: false,
    description: "Edridge-Green lantern for occupational colour vision testing — used for transport, aviation, and railway occupational medicals.",
    uses: "Occupational colour vision testing, aviation medicals, railway medicals",
    tags: ["Edridge Green", "lantern", "colour vision", "occupational"]
  },

  // ── SURGICAL & OT EQUIPMENT ──────────────────────────────────
  {
    id: 51,
    slug: "artificial-eyes",
    name: "Artificial Eyes Any Colour (Box of 20)",
    category: "Surgical & OT Equipment",
    price: 2675,
    featured: false,
    description: "High-quality acrylic artificial ocular prostheses. Available in various colours. Box of 20 eyes for fitting and dispensing. Smooth surface finish.",
    uses: "Ocular prosthetics, anophthalmic socket fitting",
    tags: ["artificial eye", "prosthesis", "anophthalmos"]
  },
  {
    id: 52,
    slug: "surgical-head-light-led",
    name: "Surgical Head Light LED Low/High Brightness",
    category: "Surgical & OT Equipment",
    price: 2140,
    featured: false,
    description: "LED surgical headlight with adjustable low and high brightness settings. Lightweight, hands-free illumination for examinations and minor procedures.",
    uses: "Minor surgical procedures, examination, ENT overlap use",
    tags: ["head light", "LED", "surgical", "hands-free"]
  },
  {
    id: 53,
    slug: "binocular-loupe",
    name: "Binocular Loupe 2.5X / 4X",
    category: "Surgical & OT Equipment",
    price: 2140,
    featured: false,
    description: "Lightweight binocular surgical loupes in 2.5x and 4x magnification. Wide field of view, long working distance, adjustable inter-pupillary distance.",
    uses: "Surgical magnification, minor procedures, dental/ophthalmic use",
    tags: ["loupe", "magnification", "surgical", "binocular"]
  },
  {
    id: 54,
    slug: "binocular-loupe-with-light",
    name: "Binocular Loupe 2.5X / 4X with Light",
    category: "Surgical & OT Equipment",
    price: 4815,
    featured: false,
    description: "Binocular surgical loupes with integrated LED illumination. Combined magnification and lighting in a single lightweight headset.",
    uses: "Surgical magnification with illumination",
    tags: ["loupe", "with light", "LED", "surgical"]
  },
  {
    id: 55,
    slug: "bipolar-cautery",
    name: "Bipolar Cautery Wet Field Foot Operated",
    category: "Surgical & OT Equipment",
    price: 13375,
    featured: false,
    description: "Wet field bipolar cautery unit with foot-pedal control. Precise haemostasis during ophthalmic surgery. Low-heat output prevents collateral tissue damage.",
    uses: "Haemostasis in ophthalmic surgery, cataract, vitreoretinal procedures",
    tags: ["cautery", "bipolar", "wet field", "haemostasis", "surgical"]
  },
  {
    id: 60,
    slug: "cataract-set-20",
    name: "Cataract Set 20 Instrument",
    category: "Surgical & OT Equipment",
    price: 6955,
    featured: false,
    description: "20-piece stainless steel cataract surgical instrument set. Includes specula, forceps, scissors, cannulas, and irrigation handles. Autoclavable.",
    uses: "Cataract surgery, anterior segment surgery",
    tags: ["cataract set", "surgical instruments", "stainless steel", "20 piece"]
  },
  {
    id: 61,
    slug: "cataract-set-40",
    name: "Cataract Set 40 Instrument",
    category: "Surgical & OT Equipment",
    price: 12840,
    featured: false,
    description: "Comprehensive 40-piece stainless steel cataract surgical instrument set. Complete for ECCE, SICS, and phacoemulsification-style procedures. Autoclavable.",
    uses: "Full cataract surgery, SICS, ECCE, teaching OTs",
    tags: ["cataract set", "surgical instruments", "stainless steel", "40 piece", "complete"]
  },
  {
    id: 62,
    slug: "ot-table",
    name: "OT Table",
    category: "Surgical & OT Equipment",
    price: 64200,
    featured: false,
    description: "Medical-grade OT surgical table with adjustable height, back section, leg section, and lateral tilt. Stainless steel frame with radiolucent top.",
    uses: "Ophthalmic surgery, general minor surgery, OT setup",
    tags: ["OT table", "surgical table", "operating table"]
  },
  {
    id: 63,
    slug: "motorized-table",
    name: "Motorized Table",
    category: "Surgical & OT Equipment",
    price: 9095,
    featured: false,
    description: "Motorized examination/instrument table with electric height adjustment. Smooth, quiet motor for precise positioning during examination and surgery.",
    uses: "Instrument positioning, examination tables, motorized adjustment",
    tags: ["motorized table", "electric", "adjustable height"]
  },
  {
    id: 64,
    slug: "safety-goggle",
    name: "Safety Goggle",
    category: "Surgical & OT Equipment",
    price: 54,
    featured: false,
    description: "Anti-splash safety goggles for clinical and surgical use. Protects against chemical splashes, UV radiation, and biological hazards.",
    uses: "Eye protection, clinical use, surgery",
    tags: ["safety goggle", "eye protection", "PPE"]
  },
  {
    id: 65,
    slug: "fumigator",
    name: "Fumigator",
    category: "Surgical & OT Equipment",
    price: 8025,
    featured: false,
    description: "Electric fumigator for OT and clinical area disinfection. Effective against bacteria, viruses, and fungi. Timer-controlled operation.",
    uses: "OT disinfection, clinical sterilisation, infection control",
    tags: ["fumigator", "disinfection", "OT", "sterilisation"]
  },
];
```

### 5.2 `/data/categories.js`

```js
export const categories = [
  {
    id: "all",
    label: "All Products",
    icon: "Grid3X3",
    color: "#0A3D62",
    bgColor: "#EEF4FA",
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
```

### 5.3 `/data/testimonials.js`

```js
export const testimonials = [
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
```

### 5.4 `/lib/utils.js`

```js
// Format price in Indian number system: ₹ 1,76,550
export const formatPrice = (price) =>
  `₹ ${Number(price).toLocaleString('en-IN')}`;

// WhatsApp enquiry link pre-filled with product name
export const whatsappLink = (productName = "") => {
  const msg = productName
    ? `Hello Glass Agencies, I am interested in *${productName}* and would like to know the price, availability, and delivery details. Please advise.`
    : `Hello Glass Agencies, I would like to enquire about your ophthalmic instruments.`;
  return `https://wa.me/919896807858?text=${encodeURIComponent(msg)}`;
};

// Email enquiry link
export const emailLink = (productName = "") => {
  const subject = productName
    ? `Enquiry: ${productName}`
    : `Product Enquiry — Glass Agencies`;
  const body = `Dear Glass Agencies,\n\nI am interested in: ${productName || '[product name]'}\n\nPlease share availability, delivery timeline, and any applicable discounts for bulk orders.\n\nThank you.`;
  return `mailto:glassagencies@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

// Slugify for URL generation
export const slugify = (str) =>
  str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// Get category color config
export const getCategoryColor = (category) => {
  const map = {
    "Slit Lamps & Microscopes":  { bg: "bg-blue-100",   text: "text-blue-800" },
    "Diagnostic Instruments":    { bg: "bg-green-100",  text: "text-green-800" },
    "Refraction Equipment":      { bg: "bg-purple-100", text: "text-purple-800" },
    "Vision Testing":            { bg: "bg-amber-100",  text: "text-amber-800" },
    "Lenses & Accessories":      { bg: "bg-cyan-100",   text: "text-cyan-800" },
    "Surgical & OT Equipment":   { bg: "bg-red-100",    text: "text-red-800" },
  };
  return map[category] || { bg: "bg-gray-100", text: "text-gray-800" };
};
```

---

## ═══════════════════════════════════════════
## SECTION 6: PAGE-BY-PAGE SPECIFICATIONS
## ═══════════════════════════════════════════

---

### PAGE 1: HOME (`/`)

#### 6.1 Top Announcement Bar
Fixed at very top, navy background (`--primary`), white text, small font.
Content: `📞 8930407858 / 9896807858  •  ✉ glassagencies@gmail.com  •  🏆 ISO 9001:2015 | ISO 13485 | CE Certified`
On mobile: cycles through these 3 items with a 4s auto-slide.

#### 6.2 Navbar (sticky, below TopBar)
- White background, subtle bottom border
- On scroll past 60px: add `backdrop-blur-md bg-white/90 shadow-md` (glassmorphism)
- Left: Logo (SVG eye lens icon + "Glass Agencies" in Playfair Display)
- Center: `Home | Products | About | Contact`
- Right: `Get a Quote` button → WhatsApp link (primary navy button)
- Mobile: hamburger icon → full-screen slide-in drawer with same links + large WhatsApp CTA

#### 6.3 Hero Section
Full viewport height (`min-h-screen`), deep navy background (`#0A3D62`).

Layout:
```
┌─────────────────────────────────────────────┐
│  [IrisBackground SVG — low opacity, rotates]│
│                                             │
│  EYEBROW LABEL: "ISO 9001:2015 Certified"  │
│                                             │
│  Where Precision                            │
│  Meets Vision.                              │  ← Playfair Display, white, clamp 3–5rem
│                                             │
│  India's trusted manufacturer of           │
│  ophthalmic instruments. Serving eye       │  ← Inter, slate-200, 1.1rem
│  doctors, hospitals & clinics.             │
│                                             │
│  [Browse Products]  [WhatsApp Enquiry]      │
│                                             │
│  ✓ 60+ Products  ✓ Direct Manufacturer     │
│  ✓ Pan-India Delivery  ✓ 12% GST Inclusive │
└─────────────────────────────────────────────┘
```
- Scroll down arrow (animated bounce) at bottom of hero

**IrisBackground SVG**: 8–10 concentric ellipses, `stroke: #00B4D8`, `stroke-opacity: 0.06`, with 4 radial spoke lines. Framer Motion: `rotate: [0, 360]`, `transition: { duration: 40, repeat: Infinity, ease: "linear" }`. Positioned right-center, ~70% of viewport height.

#### 6.4 Stats Bar
Full-width section, navy-to-dark-navy gradient background.
4 animated counter stats in a row:
```
60+              25+              100%             48hr
Products        Years Experience  ISO Certified    Dispatch
```
Use `useEffect` + `useState` to count up from 0 on viewport entry (IntersectionObserver or Framer Motion viewport trigger).

#### 6.5 Category Grid
Section title: "Shop by Category" (Playfair Display, navy)
6 cards in a `grid-cols-2 md:grid-cols-3` grid.
Each card:
- Icon (Lucide icon, category color)
- Category name (bold, Inter)
- Product count badge ("8 Products")
- Short description
- Arrow icon on hover slides right
- Background: white, hover: very light category tint
- `onClick` → `/products?category=[id]`

Categories (with product counts):
1. Slit Lamps & Microscopes — 8 products
2. Diagnostic Instruments — 13 products
3. Refraction Equipment — 9 products
4. Vision Testing — 8 products
5. Lenses & Accessories — 12 products
6. Surgical & OT Equipment — 11 products

#### 6.6 Featured Products Strip
Section title: "Best-Selling Instruments"
Subtitle: "ISO-certified, manufacturer-direct pricing"

8 product cards in horizontal scroll on mobile, 4-col grid on md+.
**Featured product IDs**: 3, 14, 16, 22, 24, 26, 27, 34, 35, 59 (pick 8 best)

Each card:
```
┌──────────────────────┐
│  [Category badge]    │
│                      │
│  [Category Icon SVG] │  ← large, colored, centered
│                      │
│  Product Name        │  ← 2 lines max, bold
│                      │
│  ₹ XX,XXX            │  ← large price, navy
│  + 12% GST           │  ← muted small
│                      │
│  [Enquire Now →]     │  ← WhatsApp link
└──────────────────────┘
```
Card hover: lift shadow + slight Y translateY(-4px)

#### 6.7 Why Choose Glass Agencies
Light grey background section.
4 columns (stack to 2×2 on mobile):
```
🏭 Direct Manufacturer     🏆 ISO & CE Certified
No distributor markup.     International quality
Best prices, always.       standards guaranteed.

🚚 Pan-India Shipping      📞 Expert Guidance
Fast courier to your       Talk to Nitin Chopra
clinic anywhere in India.  directly: 9896807858
```
Each card: icon in circle (colored), heading, 2-line body.

#### 6.8 How to Order — Process Section
Section title: "Ordering is Simple"
4 horizontal steps with connecting line (desktop), vertical stacked (mobile):

Step 1: Browse → "Find your instrument in our catalogue"
Step 2: Enquire → "WhatsApp or call us for availability"
Step 3: Confirm → "Get proforma invoice & confirm order"
Step 4: Receive → "Fast courier delivery to your clinic"

Each step: numbered circle, title, description.
On mobile: vertical with connecting vertical line.

#### 6.9 Testimonials Section
Section title: "Trusted by Doctors Across India"
3 testimonial cards with star rating, doctor name, hospital, and quote.
Light blue-grey background.
Card: white, rounded, shadow, left accent border in category color.

#### 6.10 CTA Banner
Full-width gradient banner (navy left → cyan right).
```
Need a bulk order or custom quote?
Speak directly to our team today.
[WhatsApp Now — 9896807858]
```
Large, bold, white text. Button: white text on transparent border → hover fills white/text navy.

---

### PAGE 2: PRODUCTS CATALOGUE (`/products`)

#### 6.11 Page Header
Narrow header band, navy background.
Title: "All Products" or "Category Name" (based on filter)
Breadcrumb: Home > Products

#### 6.12 Sticky Filter Bar
Sticks below navbar on scroll.
White background, subtle shadow.

Row 1 — Category tabs (horizontal scroll on mobile):
`[All] [Slit Lamps] [Diagnostic] [Refraction] [Vision Testing] [Lenses] [Surgical]`
Active tab: filled navy background, white text. Inactive: light grey.

Row 2 — Search + Sort:
```
[🔍 Search instruments...]         [Sort: ▼]
```
Sort options: Default | Price: Low to High | Price: High to Low | Name A–Z

Live search: filter by `product.name` as user types (debounced 200ms).

#### 6.13 Results Info Bar
Between filter bar and grid:
`Showing 61 products` or `Showing 8 results for "slit lamp"`
On category filter: `Slit Lamps & Microscopes — 8 products`

#### 6.14 Product Grid
`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`

**Product Card** (full spec):
```
┌──────────────────────────────┐
│  [Category badge pill]       │
│                              │
│  [Icon — large, 64×64,       │
│   category-colored]          │
│                              │
│  Product Name                │  ← Inter 600, 2-line clamp
│  (max 2 lines)               │
│                              │
│  ₹ XX,XXX                   │  ← Inter 700, navy, 1.5rem
│  + 12% GST & courier extra   │  ← 0.7rem, muted
│                              │
│  ─────────────────────────── │
│  [💬 Enquire on WhatsApp]    │  ← green button, full width
│  [View Details →]            │  ← text link, navy
└──────────────────────────────┘
```

WhatsApp button: `bg-[#25D366] hover:bg-[#128C4A] text-white`
Card: `bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1`

#### 6.15 Empty State
If search returns no results:
```
👁️ (large eye icon, muted)
No instruments found for "xyz"
Try a different search term or browse all categories.
[Clear Search]
```

#### 6.16 Pagination / Load More
Show 18 products initially (6×3). "Load More" button at bottom shows next 18.
OR: implement all 61 at once (simpler for static site — recommended).

---

### PAGE 3: PRODUCT DETAIL (`/products/[id]`)

#### 6.17 Breadcrumb
`Home > Products > Diagnostic Instruments > Schiotz Tonometer`

#### 6.18 Product Detail Layout
Two-column on desktop (40% left / 60% right), stacked on mobile.

**Left column — Visual panel:**
- Large square card, light bg (`--bg-alt`)
- Category-specific SVG illustration (build 6 category illustrations)
- Category badge overlaid top-left
- Small "ISO Certified" stamp bottom-right

**Right column — Info panel:**
```
[DIAGNOSTIC INSTRUMENTS]  ← eyebrow/badge

Schiotz Tonometer          ← Playfair Display h1

★★★★★ ISO 9001:2015 Certified

₹ 1,605                    ← large, navy, Inter 700
Per unit  |  + 12% GST applicable
Courier charges billed at actual
Prices valid for 15 days from quotation

───────────────────────────────

About this instrument:
[product.description — 2–4 lines]

Common uses:
[product.uses]

───────────────────────────────

[💬 Enquire on WhatsApp →]      ← large green button
[✉ Send Email Enquiry]          ← secondary navy outline button
[📞 Call: 9896807858]           ← text link with phone icon

───────────────────────────────
Dispatched from: Ambala Cantt, Haryana
Packing: Included
Delivery: Pan-India via courier
```

#### 6.19 Product Specs Table (below main section)
Simple 2-col table:
| Detail          | Value                    |
|-----------------|--------------------------|
| Category        | Diagnostic Instruments   |
| Price           | ₹ 1,605                  |
| Tax             | +12% GST extra           |
| Packing         | Included in price        |
| Delivery        | Pan-India via courier    |
| Origin          | Ambala Cantt, Haryana    |
| Certifications  | ISO 9001:2015, CE        |
| Price Validity  | 15 days                  |

#### 6.20 Related Products
`grid grid-cols-1 sm:grid-cols-3 gap-4`
3 products from the same category, excluding current product.
Same card style as catalogue.

#### 6.21 "Also Consider" Banner
Full-width, light tint.
"Want to compare or need a bulk quote for multiple instruments?"
`[WhatsApp for Custom Quote]` button.

---

### PAGE 4: ABOUT (`/about`)

#### 6.22 Hero / Page Header
Navy hero with IrisBackground (smaller, 30% opacity on this page — it's the focus).
"About Glass Agencies"
"Precision instruments for visionary care — made in India."

#### 6.23 Company Story Section
Two columns: text left, visual right.

**Text content:**
```
Glass Agencies is a leading manufacturer and supplier of
ophthalmic instruments, headquartered in Ambala Cantt —
India's foremost hub for precision surgical instruments.

For over two decades, we have served ophthalmologists,
optometrists, eye hospitals, and medical colleges across
India with a comprehensive range of diagnostic, surgical,
and refractive equipment.

Every instrument we supply meets stringent quality
standards, backed by ISO 9001:2015 and ISO 13485:2003
certifications — the international benchmarks for
medical device quality management.

We believe that every eye care professional deserves
access to precision instruments at fair prices. Our
direct manufacturer model eliminates middlemen, ensuring
you receive the best possible price without compromising
on quality.
```

**Right visual**: 4 certification badge cards in a 2×2 grid.

#### 6.24 Certifications Section
Full-width navy background.
Title: "Quality You Can Trust"
4 large badge cards:
- ISO 9001:2015 — Quality Management System
- ISO 13485:2003 — Medical Devices Quality Management
- D&B Certified — Dun & Bradstreet Verified Business
- CE Certified — Conformité Européenne Compliance

Each card: white icon, white title, short description on navy bg.

#### 6.25 Contact Details Section
3-col cards:
1. **Visit Us**: # 5309, Anaj Mandi, Opp Saraswati Book Depot, Nr B D High School, Ambala Cantt - 133001, Haryana, India
2. **Call Us**: 8930407858 / 9896807858 (Mon–Sat, 9AM–6PM IST) — click-to-call links
3. **Write to Us**: glassagencies@gmail.com / www.glassagencies.com — mailto + external link

Contact person card:
```
Nitin Chopra
Senior Representative
📱 9896807858
💬 [Chat on WhatsApp]
```

#### 6.26 Terms & Conditions Section
Clean white section, clear typography.
Title: "Terms & Conditions"
Content as styled list (not bullet — use checkmark icons ✓):
- All quoted prices are nett, ex-works Ambala, India
- Packing charges are included in the listed price
- Courier charges will be billed at actual upon dispatch
- GST @ 12% will be charged extra on all products
- Quoted prices are valid for 15 days from date of quotation
- For bulk orders, please contact us for special pricing
- All products are ISO and CE certified where applicable

---

### PAGE 5: CONTACT (`/contact`)

#### 6.27 Page Header
Simple navy header.
"Get in Touch"
"We respond within 2 hours on WhatsApp. Mon–Sat, 9AM–6PM IST."

#### 6.28 Two-Column Layout

**Left — Enquiry Form:**
```
Full Name *
Organisation / Hospital / Clinic *
Phone Number *
Email Address
City / State *
Products Interested In (text area — "e.g. Slit Lamp, Trial Set...")
Your Message / Requirements (text area)

[Submit Enquiry →]
```

On submit:
1. Validate required fields
2. Show toast: "Opening your email client..."
3. Open `mailto:glassagencies@gmail.com` with pre-filled subject and body
4. Also show: "Or message us directly on WhatsApp" with button

**Right — Contact Info:**

Card 1 — Address:
```
📍 Glass Agencies
#5309, Anaj Mandi,
Opp Saraswati Book Depot,
Nr B D High School,
Ambala Cantt - 133001
Haryana, India
```

Card 2 — Phone:
```
📞 8930407858
📞 9896807858
(Mon–Sat, 9:00 AM – 6:00 PM IST)
```

Card 3 — Email / Web:
```
✉ glassagencies@gmail.com
🌐 www.glassagencies.com
```

Large WhatsApp button:
```
[💬 Chat on WhatsApp — 9896807858]
```
Full width, green, with subtle pulsing dot animation.

#### 6.29 Map Embed
Below the form section.
Google Maps embed iframe for Ambala Cantt location:
```html
<iframe
  src="https://maps.google.com/maps?q=Ambala+Cantt,+Haryana,+India&output=embed"
  width="100%" height="400" style="border:0;" allowfullscreen loading="lazy"
/>
```

#### 6.30 Quick Enquiry Floating Button
Fixed bottom-right: green circle, WhatsApp icon, subtle pulse ring animation.
On mobile: also shows "Chat with us" text label.
`href={whatsappLink()}`

---

### PAGE 6: 404 NOT FOUND (`/not-found.js`)

```
[Large SVG: eye icon with "404" as pupil]
Oops — We can't find that page.
The instrument you're looking for may have moved.
[Browse All Products] [Go to Home]
```

---

## ═══════════════════════════════════════════
## SECTION 7: SHARED COMPONENTS — DETAILED SPECS
## ═══════════════════════════════════════════

### 7.1 IrisBackground Component

```jsx
// components/shared/IrisBackground.jsx
// Animated SVG: 8 concentric ellipses + 4 radial spokes
// stroke: #00B4D8, opacity: 0.06 (tweak per page)
// Framer Motion: rotate 0→360, 40s, linear, infinite
// Position: absolute, right: -10%, top: 50%, transform: translateY(-50%)
// Size: min(70vw, 600px)
// pointer-events: none, z-index: 0 (content is z-index: 1)
```

### 7.2 WhatsApp FAB

```jsx
// Fixed bottom-right: right-6 bottom-6 (or bottom-20 to not clash with mobile nav)
// z-index: 50
// Green circle button, 56px diameter on desktop, 48px mobile
// WhatsApp SVG icon (white)
// Pulse ring: pseudo-element / before with scale + opacity animation, 2s infinite
// Tooltip on hover (desktop): "Chat with us on WhatsApp"
// href: whatsappLink()
// target: _blank, rel: noopener noreferrer
```

### 7.3 Footer

```jsx
// 4-column footer on desktop, 2-col on tablet, stacked on mobile
//
// Col 1 — Brand:
//   Logo + tagline: "Precision Instruments for Visionary Care"
//   Short 2-line about
//   Social: WhatsApp icon, Email icon
//
// Col 2 — Quick Links:
//   Home, Products, About, Contact
//
// Col 3 — Product Categories:
//   All 6 categories as links to /products?category=X
//
// Col 4 — Contact:
//   Address (short form)
//   Phone: 8930407858
//   Email: glassagencies@gmail.com
//   Hours: Mon–Sat, 9AM–6PM
//
// Bottom bar:
//   Certification badges (small): ISO 9001 | ISO 13485 | D&B | CE
//   © 2025 Glass Agencies. All prices ex-works Ambala + 12% GST + courier.
//   Prices valid 15 days.
```

---

## ═══════════════════════════════════════════
## SECTION 8: SEO, META & PERFORMANCE
## ═══════════════════════════════════════════

### 8.1 Root Layout Metadata (`/app/layout.js`)

```js
export const metadata = {
  title: {
    default: 'Glass Agencies — Ophthalmic Instruments | Ambala, India',
    template: '%s | Glass Agencies'
  },
  description: 'ISO & CE certified manufacturer of ophthalmic instruments. Slit lamps, surgical microscopes, ophthalmoscopes, trial sets, and 60+ more products. Direct manufacturer prices. Based in Ambala, India.',
  keywords: [
    'ophthalmic instruments India', 'slit lamp price India', 'buy ophthalmoscope',
    'ophthalmic equipment manufacturer Ambala', 'eye testing instruments',
    'surgical microscope ophthalmology', 'trial lens set India',
    'auto refractometer price India', 'Glass Agencies Ambala'
  ],
  openGraph: {
    title: 'Glass Agencies — Ophthalmic Instruments',
    description: 'ISO certified manufacturer. 60+ ophthalmic products. Direct pricing.',
    url: 'https://glassagencies.com',
    siteName: 'Glass Agencies',
    locale: 'en_IN',
    type: 'website',
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://glassagencies.com' }
};
```

### 8.2 Per-Page Metadata

Each page exports its own metadata:
```js
// products/page.js
export const metadata = {
  title: 'Products',
  description: 'Browse all 61 ophthalmic instruments...'
}

// products/[id]/page.js — generateMetadata function:
export async function generateMetadata({ params }) {
  const product = products.find(p => p.id === parseInt(params.id));
  return {
    title: product.name,
    description: product.description,
  };
}
```

### 8.3 Sitemap (`/app/sitemap.js`)

```js
export default function sitemap() {
  const productUrls = products.map(p => ({
    url: `https://glassagencies.com/products/${p.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    { url: 'https://glassagencies.com', priority: 1.0 },
    { url: 'https://glassagencies.com/products', priority: 0.9 },
    { url: 'https://glassagencies.com/about', priority: 0.6 },
    { url: 'https://glassagencies.com/contact', priority: 0.7 },
    ...productUrls,
  ];
}
```

### 8.4 Performance Rules
- Use `next/image` for any images (once real product photos are available)
- Use `loading="lazy"` on map iframe
- Use `next/link` for all internal navigation
- Avoid heavy libraries — no jQuery, no Bootstrap
- All animations use `transform` and `opacity` only (GPU-composited, no layout thrash)
- Framer Motion: use `viewport={{ once: true }}` on scroll reveals (animate once)

---

## ═══════════════════════════════════════════
## SECTION 9: TAILWIND CONFIG
## ═══════════════════════════════════════════

```js
// tailwind.config.js
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0A3D62',
          mid: '#1A5F8A',
          light: '#2182B8',
        },
        accent: {
          DEFAULT: '#00B4D8',
          light: '#90E0EF',
          dark: '#0096C7',
        },
        warm: {
          DEFAULT: '#F4A261',
          dark: '#E76F2E',
        },
        surface: {
          DEFAULT: '#F8FAFD',
          alt: '#EEF4FA',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 16px rgba(10,61,98,0.08)',
        'card-hover': '0 8px 32px rgba(10,61,98,0.15)',
      },
      animation: {
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'count-up': 'count-up 0.5s ease-out forwards',
      },
      keyframes: {
        'pulse-ring': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.7' },
          '50%': { transform: 'scale(1.15)', opacity: '0' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
```

---

## ═══════════════════════════════════════════
## SECTION 10: RESPONSIVE BREAKPOINTS
## ═══════════════════════════════════════════

Follow Tailwind defaults:
- `sm`: 640px (large phones, small tablets)
- `md`: 768px (tablets)
- `lg`: 1024px (laptops)
- `xl`: 1280px (desktops)

Key responsive rules:
```
Navbar:         desktop = full links + CTA | mobile = hamburger drawer
Hero:           desktop = left-aligned text + right iris | mobile = center, stacked
Stats bar:      desktop = 4-col row | mobile = 2×2 grid
Category grid:  desktop = 3-col | mobile = 2-col
Product grid:   desktop = 3-col | mobile = 1-col (full card)
Product detail: desktop = 2-col | mobile = stacked (visual → info)
Footer:         desktop = 4-col | tablet = 2-col | mobile = 1-col
Process steps:  desktop = horizontal | mobile = vertical
```

---

## ═══════════════════════════════════════════
## SECTION 11: ACCESSIBILITY
## ═══════════════════════════════════════════

- All buttons: `aria-label` when icon-only
- All links: descriptive text or `aria-label`
- Images: `alt` text required
- Form fields: `<label>` with `htmlFor` matching input `id`
- Focus visible: `focus:outline-2 focus:outline-offset-2 focus:outline-accent`
- Reduced motion: wrap all Framer Motion in `useReducedMotion()` check
- Color contrast: all text vs background ≥ 4.5:1 (WCAG AA)
- Keyboard navigation: Tab, Enter, Space, Escape all work correctly
- Skip to main content link: hidden until focused, for screen readers

---

## ═══════════════════════════════════════════
## SECTION 12: BUSINESS INFO (REFERENCE)
## ═══════════════════════════════════════════

```
Company Name:   Glass Agencies
Type:           Manufacturer & Supplier
Certifications: ISO 9001:2015, ISO 13485:2003, D&B Certified, CE Certified
Address:        #5309, Anaj Mandi, Opp Saraswati Book Depot,
                Nr B D High School, Ambala Cantt - 133001,
                Haryana, India
Phone 1:        8930407858
Phone 2:        9896807858
WhatsApp:       9896807858  (+91 prefix for wa.me link)
Email:          glassagencies@gmail.com
Website:        www.glassagencies.com
Contact Person: Nitin Chopra (9896807858)
Business Hours: Monday to Saturday, 9:00 AM – 6:00 PM IST
Specialty:      Ophthalmic Instruments — Manufacturing & Supply

Pricing Terms:
- All prices nett, ex-works Ambala, India
- Packing included in listed price
- Courier charges billed at actual
- GST @ 12% charged extra
- Price validity: 15 days from quotation date
```

---

## ═══════════════════════════════════════════
## SECTION 13: QUICK BUILD CHECKLIST
## ═══════════════════════════════════════════

Claude Code should build in this order:

1. [ ] `npm init` + install dependencies
2. [ ] `tailwind.config.js` with brand tokens
3. [ ] `app/globals.css` with CSS variables
4. [ ] `data/products.js` — all 61 products
5. [ ] `data/categories.js`
6. [ ] `data/testimonials.js`
7. [ ] `lib/utils.js`
8. [ ] `components/shared/IrisBackground.jsx`
9. [ ] `components/shared/WhatsAppFAB.jsx`
10. [ ] `components/shared/CertificationsRow.jsx`
11. [ ] `components/shared/BreadCrumb.jsx`
12. [ ] `components/layout/TopBar.jsx`
13. [ ] `components/layout/Navbar.jsx`
14. [ ] `components/layout/Footer.jsx`
15. [ ] `app/layout.js` (root layout assembling TopBar + Navbar + Footer)
16. [ ] `components/home/HeroSection.jsx`
17. [ ] `components/home/StatsBar.jsx`
18. [ ] `components/home/CategoryGrid.jsx`
19. [ ] `components/home/FeaturedProducts.jsx`
20. [ ] `components/home/WhyChooseUs.jsx`
21. [ ] `components/home/ProcessSection.jsx`
22. [ ] `components/home/TestimonialsSection.jsx`
23. [ ] `components/home/CTABanner.jsx`
24. [ ] `app/page.js` (assemble home sections)
25. [ ] `components/products/ProductCard.jsx`
26. [ ] `components/products/FilterBar.jsx`
27. [ ] `components/products/ProductGrid.jsx`
28. [ ] `app/products/page.js`
29. [ ] `components/products/ProductDetail.jsx`
30. [ ] `components/products/RelatedProducts.jsx`
31. [ ] `app/products/[id]/page.js`
32. [ ] `app/about/page.js`
33. [ ] `components/contact/ContactForm.jsx`
34. [ ] `components/contact/ContactInfoCard.jsx`
35. [ ] `components/contact/MapEmbed.jsx`
36. [ ] `app/contact/page.js`
37. [ ] `app/not-found.js`
38. [ ] `app/sitemap.js`
39. [ ] Final responsive + accessibility pass

---

*End of Prompt — Glass Agencies Website Build Brief*
*Prepared for Claude Code — June 2025*
*Business Contact: Nitin Chopra | 9896807858 | glassagencies@gmail.com*
