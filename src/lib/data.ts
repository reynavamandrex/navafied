export type Category = "hair" | "spa" | "nails" | "facial" | "barber";
export type PriceTier = 1 | 2 | 3 | 4;

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: "hair", label: "Hair" },
  { value: "spa", label: "Spa" },
  { value: "nails", label: "Nails" },
  { value: "facial", label: "Facial" },
  { value: "barber", label: "Barber" },
];

export const PRICE_TIERS: { value: PriceTier; label: string; symbol: string }[] = [
  { value: 1, label: "Budget", symbol: "₱" },
  { value: 2, label: "Mid-range", symbol: "₱₱" },
  { value: 3, label: "Premium", symbol: "₱₱₱" },
  { value: 4, label: "Luxury", symbol: "₱₱₱₱" },
];

export const PROVINCES = [
  "Anywhere in the Philippines",
  "Metro Manila",
  "Cebu",
  "Davao del Sur",
  "Benguet",
  "Iloilo",
  "Negros Occidental",
  "Pampanga",
  "Batangas",
  "Cavite",
];

export interface Service {
  id: string;
  name: string;
  durationMin: number;
  price: number;
  description?: string;
}

export interface Salon {
  id: string;
  slug: string;
  name: string;
  category: Category;
  priceTier: PriceTier;
  tagline: string;
  description: string;
  city: string;
  province: string;
  address: string;
  rating: number;
  reviewCount: number;
  featured?: boolean;
  image: string;
  services: Service[];
}

export const SALONS: Salon[] = [
  {
    id: "s1",
    slug: "the-glow-room-makati",
    name: "The Glow Room",
    category: "facial",
    priceTier: 3,
    tagline: "Skin-first facials for Manila's after-hours crowd.",
    description:
      "A minimalist facial bar in the heart of Makati offering medical-grade treatments, HydraFacials, and LED therapy in a calm, clinical-clean space.",
    city: "Makati City",
    province: "Metro Manila",
    address: "Legazpi Village, Makati City, Metro Manila",
    rating: 4.9,
    reviewCount: 312,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    services: [
      { id: "s1-1", name: "HydraFacial", durationMin: 60, price: 3200 },
      { id: "s1-2", name: "LED Light Therapy", durationMin: 30, price: 1500 },
      { id: "s1-3", name: "Deep Pore Cleansing Facial", durationMin: 45, price: 1800 },
      { id: "s1-4", name: "Vitamin C Glow Facial", durationMin: 50, price: 2200 },
    ],
  },
  {
    id: "s2",
    slug: "cebu-hair-co",
    name: "Cebu Hair Co.",
    category: "hair",
    priceTier: 2,
    tagline: "Precision cuts and color, born on Osmeña Boulevard.",
    description:
      "A neighborhood hair studio known for honest consultations, K-perm expertise, and balayage that survives the Cebu humidity.",
    city: "Cebu City",
    province: "Cebu",
    address: "Osmeña Blvd, Cebu City, Cebu",
    rating: 4.7,
    reviewCount: 188,
    image:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    services: [
      { id: "s2-1", name: "Haircut & Style", durationMin: 45, price: 450 },
      { id: "s2-2", name: "Balayage", durationMin: 180, price: 3500 },
      { id: "s2-3", name: "Korean Digital Perm", durationMin: 150, price: 2800 },
      { id: "s2-4", name: "Keratin Treatment", durationMin: 120, price: 2500 },
    ],
  },
  {
    id: "s3",
    slug: "baguio-pine-spa",
    name: "Pine & Stone Spa",
    category: "spa",
    priceTier: 2,
    tagline: "Special ka. Special siya. Special tayong lahat.",
    description:
      "Tucked in the pines of Baguio, this family-run spa pairs traditional hilot techniques with hot stone therapy and a mountain-air chill you can't fake.",
    city: "Baguio City",
    province: "Benguet",
    address: "Session Road, Baguio City, Benguet",
    rating: 4.8,
    reviewCount: 241,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    services: [
      { id: "s3-1", name: "Classic Swedish Massage", durationMin: 60, price: 650 },
      { id: "s3-2", name: "Hot Stone Therapy", durationMin: 75, price: 950 },
      { id: "s3-3", name: "Hilot Massage", durationMin: 60, price: 600 },
      { id: "s3-4", name: "Hand & Foot Spa", durationMin: 45, price: 450 },
    ],
  },
  {
    id: "s4",
    slug: "nail-bar-bgc",
    name: "Lacquer Nail Bar",
    category: "nails",
    priceTier: 3,
    tagline: "BGC's gel bar for the perpetually put-together.",
    description:
      "Hospital-grade sterilization, imported gel lines, and nail art that actually looks like the reference photo. Walk-ins welcome, appointments preferred.",
    city: "Taguig City",
    province: "Metro Manila",
    address: "5th Ave, Bonifacio Global City, Taguig",
    rating: 4.9,
    reviewCount: 402,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    services: [
      { id: "s4-1", name: "Gel Manicure", durationMin: 45, price: 650 },
      { id: "s4-2", name: "Gel Pedicure", durationMin: 60, price: 750 },
      { id: "s4-3", name: "Nail Art (per hand)", durationMin: 30, price: 300 },
      { id: "s4-4", name: "Builder Gel Extension", durationMin: 90, price: 1400 },
    ],
  },
  {
    id: "s5",
    slug: "the-clean-cut-barbershop",
    name: "The Clean Cut Barbershop",
    category: "barber",
    priceTier: 2,
    tagline: "Old-school barbering, new-school playlists.",
    description:
      "Straight razor fades, hot towel shaves, and a waiting area with actual good coffee. A Quezon City staple since 2018.",
    city: "Quezon City",
    province: "Metro Manila",
    address: "Tomas Morato Ave, Quezon City, Metro Manila",
    rating: 4.8,
    reviewCount: 519,
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    services: [
      { id: "s5-1", name: "Signature Fade", durationMin: 40, price: 380 },
      { id: "s5-2", name: "Hot Towel Shave", durationMin: 30, price: 280 },
      { id: "s5-3", name: "Beard Trim & Line-up", durationMin: 20, price: 200 },
      { id: "s5-4", name: "Full Grooming Package", durationMin: 75, price: 750 },
    ],
  },
  {
    id: "s6",
    slug: "davao-wellness-studio",
    name: "Davao Wellness Studio",
    category: "spa",
    priceTier: 3,
    tagline: "Mindanao's calmest hour, every day of the week.",
    description:
      "A wellness retreat built around aromatherapy, body scrubs made with local coconut and calamansi, and a strict no-phones-in-the-treatment-room policy.",
    city: "Davao City",
    province: "Davao del Sur",
    address: "Roxas Ave, Davao City, Davao del Sur",
    rating: 4.7,
    reviewCount: 156,
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    services: [
      { id: "s6-1", name: "Coconut Body Scrub", durationMin: 60, price: 1100 },
      { id: "s6-2", name: "Aromatherapy Massage", durationMin: 75, price: 1300 },
      { id: "s6-3", name: "Calamansi Brightening Wrap", durationMin: 50, price: 1200 },
      { id: "s6-4", name: "Signature 2-Hour Retreat", durationMin: 120, price: 2600 },
    ],
  },
  {
    id: "s7",
    slug: "iloilo-hair-studio",
    name: "Marina Hair Studio",
    category: "hair",
    priceTier: 1,
    tagline: "Affordable, reliable, and always on time.",
    description:
      "A no-frills, high-skill hair studio near Iloilo's esplanade — trusted for clean cuts, root touch-ups, and rebonding that actually lasts.",
    city: "Iloilo City",
    province: "Iloilo",
    address: "Diversion Rd, Iloilo City, Iloilo",
    rating: 4.6,
    reviewCount: 97,
    image:
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    services: [
      { id: "s7-1", name: "Haircut", durationMin: 30, price: 200 },
      { id: "s7-2", name: "Rebond", durationMin: 180, price: 1800 },
      { id: "s7-3", name: "Root Touch-Up Color", durationMin: 90, price: 900 },
      { id: "s7-4", name: "Hair Spa Treatment", durationMin: 60, price: 550 },
    ],
  },
  {
    id: "s8",
    slug: "bacolod-nail-lounge",
    name: "Sweet Lounge Nails",
    category: "nails",
    priceTier: 1,
    tagline: "Bacolod's sweetest gel manis, no cap.",
    description:
      "Bright, pastel, and always booked by Friday afternoon — Sweet Lounge is where Bacolod goes for chrome nails and quick, friendly service.",
    city: "Bacolod City",
    province: "Negros Occidental",
    address: "Lacson St, Bacolod City, Negros Occidental",
    rating: 4.5,
    reviewCount: 133,
    image:
      "https://images.unsplash.com/photo-1610992015732-2449b76344bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    services: [
      { id: "s8-1", name: "Classic Manicure", durationMin: 30, price: 180 },
      { id: "s8-2", name: "Gel Polish", durationMin: 40, price: 350 },
      { id: "s8-3", name: "Chrome Nail Art", durationMin: 50, price: 500 },
      { id: "s8-4", name: "Pedicure Spa", durationMin: 45, price: 300 },
    ],
  },
  {
    id: "s9",
    slug: "clark-facial-clinic",
    name: "Luminous Skin Clinic",
    category: "facial",
    priceTier: 4,
    tagline: "Pampanga's premier destination for clinical skincare.",
    description:
      "A doctor-led skin clinic offering advanced facials, microneedling, and personalized skincare plans for clients who don't compromise.",
    city: "Angeles City",
    province: "Pampanga",
    address: "Clark Freeport Zone, Angeles City, Pampanga",
    rating: 5.0,
    reviewCount: 88,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    services: [
      { id: "s9-1", name: "Microneedling", durationMin: 60, price: 4500 },
      { id: "s9-2", name: "Diamond Peel", durationMin: 45, price: 1800 },
      { id: "s9-3", name: "Signature Glow Facial", durationMin: 60, price: 2800 },
      { id: "s9-4", name: "Anti-Aging Consultation + Facial", durationMin: 90, price: 5200 },
    ],
  },
  {
    id: "s10",
    slug: "batangas-barber-house",
    name: "Barber House Batangas",
    category: "barber",
    priceTier: 1,
    tagline: "Every fade, sharp. Every wait, short.",
    description:
      "A fast, friendly, family-owned barbershop serving Batangas City with classic cuts and modern fades since 2015.",
    city: "Batangas City",
    province: "Batangas",
    address: "P. Burgos St, Batangas City, Batangas",
    rating: 4.6,
    reviewCount: 210,
    image:
      "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    services: [
      { id: "s10-1", name: "Regular Haircut", durationMin: 25, price: 150 },
      { id: "s10-2", name: "Skin Fade", durationMin: 40, price: 250 },
      { id: "s10-3", name: "Beard Shape-Up", durationMin: 15, price: 120 },
      { id: "s10-4", name: "Kids Haircut", durationMin: 20, price: 130 },
    ],
  },
  {
    id: "s11",
    slug: "tagaytay-spa-retreat",
    name: "Ridgeline Spa Retreat",
    category: "spa",
    priceTier: 4,
    tagline: "Cool air, warm stones, Taal views.",
    description:
      "A hilltop spa retreat overlooking Taal Lake, offering full-day wellness packages, couples massages, and a private onsen-style soaking tub.",
    city: "Tagaytay City",
    province: "Cavite",
    address: "Tagaytay-Nasugbu Hwy, Tagaytay City, Cavite",
    rating: 4.9,
    reviewCount: 174,
    image:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    services: [
      { id: "s11-1", name: "Couples Massage", durationMin: 90, price: 3800 },
      { id: "s11-2", name: "Full Day Wellness Package", durationMin: 240, price: 7500 },
      { id: "s11-3", name: "Onsen Soak (private)", durationMin: 60, price: 1800 },
      { id: "s11-4", name: "Deep Tissue Massage", durationMin: 75, price: 1600 },
    ],
  },
  {
    id: "s12",
    slug: "manila-mens-grooming",
    name: "Ermita Grooming Co.",
    category: "barber",
    priceTier: 3,
    tagline: "Grooming for the modern Manileño.",
    description:
      "A members-friendly grooming lounge in Ermita offering premium cuts, scalp treatments, and grooming memberships for the busy professional.",
    city: "Manila",
    province: "Metro Manila",
    address: "Roxas Blvd, Ermita, Manila",
    rating: 4.8,
    reviewCount: 265,
    image:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200",
    services: [
      { id: "s12-1", name: "Executive Haircut", durationMin: 45, price: 650 },
      { id: "s12-2", name: "Scalp Treatment", durationMin: 40, price: 900 },
      { id: "s12-3", name: "Hot Towel Shave", durationMin: 30, price: 500 },
      { id: "s12-4", name: "Grooming Membership Session", durationMin: 60, price: 1200 },
    ],
  },
];

export function getSalonBySlug(slug: string) {
  return SALONS.find((s) => s.slug === slug);
}

export function getServiceById(salon: Salon, serviceId: string) {
  return salon.services.find((s) => s.id === serviceId);
}

export function priceRangeLabel(salon: Salon) {
  const tier = PRICE_TIERS.find((t) => t.value === salon.priceTier)!;
  return tier;
}
