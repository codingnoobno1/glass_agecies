export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: number;
  featured: boolean;
  description: string;
  uses: string;
  tags: string[];
}

export const products: Product[] = [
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
  }
];
