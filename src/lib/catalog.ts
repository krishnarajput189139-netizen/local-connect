import { featuredArtisans, featuredBusinesses, trendingProducts } from "@/lib/mock-data";
import { businessProducts, businessServices, artisanProducts } from "@/lib/mock-dashboard-data";
import { categories } from "@/config/site";

// ---------------------------------------------------------------------------
// Seller profiles (public-facing extensions of the homepage mock data)
// ---------------------------------------------------------------------------

export interface ArtisanProfile {
  id: string;
  slug: string;
  name: string;
  craft: string;
  categorySlug: string;
  location: string;
  rating: number;
  reviews: number;
  followers: number;
  years: number;
  verified: boolean;
  gradient: string;
  story: string;
  productIds: string[];
  galleryGradients: string[];
}

export const artisanProfiles: Record<string, ArtisanProfile> = {
  "meera-handlooms": {
    id: "a1",
    slug: "meera-handlooms",
    name: "Meera Devi",
    craft: "Banarasi Silk Weaving",
    categorySlug: "handloom-textiles",
    location: "Varanasi, UP",
    rating: 4.9,
    reviews: 312,
    followers: 2840,
    years: 22,
    verified: true,
    gradient: "from-primary-500 to-secondary-500",
    story:
      "Third-generation weaver from Varanasi, specialising in handwoven Banarasi silk sarees using traditional zari techniques passed down through my family for over 60 years.",
    productIds: ["p1", "p6", "p7", "p8"],
    galleryGradients: [
      "from-primary-500 to-secondary-400",
      "from-accent-400 to-primary-400",
      "from-secondary-400 to-accent-400",
      "from-primary-600 to-accent-300",
      "from-secondary-500 to-primary-300",
    ],
  },
  "arjun-pottery-studio": {
    id: "a2",
    slug: "arjun-pottery-studio",
    name: "Arjun Prajapati",
    craft: "Blue Pottery",
    categorySlug: "pottery-ceramics",
    location: "Jaipur, Rajasthan",
    rating: 4.8,
    reviews: 187,
    followers: 1560,
    years: 15,
    verified: true,
    gradient: "from-accent-500 to-primary-500",
    story:
      "Fifteen years perfecting Jaipur's iconic blue pottery — hand-thrown, hand-painted with cobalt oxide, and fired the traditional way in a family-run kiln.",
    productIds: ["p2"],
    galleryGradients: [
      "from-accent-400 to-primary-400",
      "from-primary-500 to-secondary-400",
      "from-accent-500 to-warning",
      "from-secondary-400 to-accent-400",
    ],
  },
  "lakshmi-silver-jewels": {
    id: "a3",
    slug: "lakshmi-silver-jewels",
    name: "Lakshmi Narayan",
    craft: "Kolhapuri Silver Jewellery",
    categorySlug: "jewellery",
    location: "Kolhapur, Maharashtra",
    rating: 5.0,
    reviews: 96,
    followers: 980,
    years: 9,
    verified: true,
    gradient: "from-secondary-500 to-accent-500",
    story:
      "Handcrafting Kolhapuri silver filigree jewellery using techniques learned from my grandmother — every piece is oxidised and finished entirely by hand.",
    productIds: ["p3"],
    galleryGradients: [
      "from-secondary-400 to-accent-400",
      "from-primary-600 to-accent-300",
      "from-accent-400 to-primary-400",
    ],
  },
  "hassan-woodcraft": {
    id: "a4",
    slug: "hassan-woodcraft",
    name: "Hassan Khatri",
    craft: "Sheesham Woodcarving",
    categorySlug: "woodwork-furniture",
    location: "Saharanpur, UP",
    rating: 4.7,
    reviews: 143,
    followers: 1120,
    years: 18,
    verified: false,
    gradient: "from-primary-600 to-accent-400",
    story:
      "Saharanpur has carved wood for centuries — I continue that legacy with hand-carved sheesham furniture and décor, finished with natural oils, no veneers.",
    productIds: ["p4"],
    galleryGradients: [
      "from-primary-600 to-accent-300",
      "from-secondary-500 to-primary-300",
      "from-accent-500 to-warning",
    ],
  },
};

export interface BusinessProfile {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  location: string;
  rating: number;
  reviews: number;
  distanceKm: number;
  gradient: string;
  description: string;
  productIds: string[];
  serviceIds: string[];
}

export const businessProfiles: Record<string, BusinessProfile> = {
  "spice-route-kanpur": {
    id: "b1",
    slug: "spice-route-kanpur",
    name: "Spice Route Traders",
    category: "Food & Spices",
    categorySlug: "food-spices",
    location: "Kanpur, UP",
    rating: 4.6,
    reviews: 421,
    distanceKm: 1.2,
    gradient: "from-accent-500 to-warning",
    description:
      "Family-run spice trading business sourcing directly from farms across India — Kashmiri saffron, single-origin peppercorns, and small-batch ground masalas.",
    productIds: ["p5", "b_p1", "b_p2", "b_p3"],
    serviceIds: [],
  },
  "greenleaf-ayurveda": {
    id: "b2",
    slug: "greenleaf-ayurveda",
    name: "Greenleaf Ayurveda Clinic",
    category: "Wellness",
    categorySlug: "wellness-ayurveda",
    location: "Kanpur, UP",
    rating: 4.8,
    reviews: 268,
    distanceKm: 2.4,
    gradient: "from-secondary-500 to-secondary-700",
    description:
      "A neighbourhood Ayurveda clinic offering consultations and therapies rooted in classical texts, adapted for modern lifestyles.",
    productIds: [],
    serviceIds: ["b_s1", "b_s2"],
  },
  "stitch-studio-tailoring": {
    id: "b3",
    slug: "stitch-studio-tailoring",
    name: "Stitch Studio",
    category: "Tailoring & Fashion",
    categorySlug: "tailoring-fashion",
    location: "Kanpur, UP",
    rating: 4.5,
    reviews: 156,
    distanceKm: 0.8,
    gradient: "from-primary-500 to-primary-700",
    description:
      "Custom tailoring for everyday and festive wear — precise measurements, quick turnaround, and alterations while you wait.",
    productIds: [],
    serviceIds: ["svc_tailor1"],
  },
  "urban-fix-repairs": {
    id: "b4",
    slug: "urban-fix-repairs",
    name: "Urban Fix Repairs",
    category: "Repair Services",
    categorySlug: "repair-services",
    location: "Kanpur, UP",
    rating: 4.4,
    reviews: 203,
    distanceKm: 3.1,
    gradient: "from-slate-600 to-slate-800",
    description:
      "Doorstep repair for electronics, appliances, and gadgets — transparent pricing and a 30-day service guarantee.",
    productIds: [],
    serviceIds: ["svc_repair1"],
  },
};

// ---------------------------------------------------------------------------
// Products (merges homepage trending products + dashboard mock listings)
// ---------------------------------------------------------------------------

export interface CatalogProduct {
  id: string;
  name: string;
  price: number;
  originalPrice: number | null;
  rating: number;
  reviews: number;
  gradient: string;
  sellerType: "artisan" | "business";
  sellerSlug: string;
  sellerName: string;
  categorySlug: string;
  description: string;
  stock: number | null;
}

function findArtisanSlugByName(name: string) {
  return Object.values(artisanProfiles).find((a) => a.name === name)?.slug ?? "meera-handlooms";
}
function findBusinessSlugByName(name: string) {
  return Object.values(businessProfiles).find((b) => b.name === name)?.slug ?? "spice-route-kanpur";
}

const extraProducts: CatalogProduct[] = [
  {
    id: "p7",
    name: "Zari Border Dupatta",
    price: 1899,
    originalPrice: null,
    rating: 4.6,
    reviews: 21,
    gradient: "from-secondary-400 to-accent-400",
    sellerType: "artisan",
    sellerSlug: "meera-handlooms",
    sellerName: "Meera Devi",
    categorySlug: "handloom-textiles",
    description: "A handwoven dupatta finished with a traditional zari border, dyed using natural pigments.",
    stock: 0,
  },
  {
    id: "p8",
    name: "Silk Stole — Festive Collection",
    price: 2299,
    originalPrice: null,
    rating: 4.8,
    reviews: 8,
    gradient: "from-primary-600 to-accent-300",
    sellerType: "artisan",
    sellerSlug: "meera-handlooms",
    sellerName: "Meera Devi",
    categorySlug: "handloom-textiles",
    description: "Lightweight pure silk stole with a hand-finished edge, part of this season's festive collection.",
    stock: 9,
  },
  {
    id: "b_p1",
    name: "Kashmiri Saffron (5g)",
    price: 649,
    originalPrice: 799,
    rating: 4.6,
    reviews: 88,
    gradient: "from-accent-500 to-warning",
    sellerType: "business",
    sellerSlug: "spice-route-kanpur",
    sellerName: "Spice Route Traders",
    categorySlug: "food-spices",
    description: "Grade-1 Kashmiri saffron, hand-picked and lab-tested for purity.",
    stock: 34,
  },
  {
    id: "b_p2",
    name: "Organic Garam Masala (200g)",
    price: 249,
    originalPrice: null,
    rating: 4.5,
    reviews: 143,
    gradient: "from-primary-500 to-secondary-400",
    sellerType: "business",
    sellerSlug: "spice-route-kanpur",
    sellerName: "Spice Route Traders",
    categorySlug: "food-spices",
    description: "A small-batch blend of 12 whole spices, roasted and stone-ground in-house.",
    stock: 60,
  },
  {
    id: "b_p3",
    name: "Cold-Pressed Mustard Oil (1L)",
    price: 399,
    originalPrice: null,
    rating: 4.3,
    reviews: 51,
    gradient: "from-secondary-500 to-primary-300",
    sellerType: "business",
    sellerSlug: "spice-route-kanpur",
    sellerName: "Spice Route Traders",
    categorySlug: "food-spices",
    description: "Traditional wooden cold-press (kachi ghani) mustard oil, unrefined and unfiltered.",
    stock: 0,
  },
];

export const productCatalog: CatalogProduct[] = [
  ...trendingProducts.map((p) => {
    const isBusiness = p.seller === "Spice Route Traders";
    const sellerType: "artisan" | "business" = isBusiness ? "business" : "artisan";
    const sellerSlug = isBusiness ? findBusinessSlugByName(p.seller) : findArtisanSlugByName(p.seller);
    const categorySlug = isBusiness
      ? businessProfiles[sellerSlug]?.categorySlug ?? "food-spices"
      : artisanProfiles[sellerSlug]?.categorySlug ?? "handloom-textiles";
    return {
      id: p.id,
      name: p.name,
      price: p.price,
      originalPrice: p.originalPrice,
      rating: p.rating,
      reviews: 40 + ((p.id.length * 7) % 90),
      gradient: p.gradient,
      sellerType,
      sellerSlug,
      sellerName: p.seller,
      categorySlug,
      description: `A best-selling piece by ${p.seller}, loved for its craftsmanship and quality finish.`,
      stock: 12,
    };
  }),
  ...extraProducts,
];

export function getProductById(id: string) {
  return productCatalog.find((p) => p.id === id) ?? null;
}

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------

export interface CatalogService {
  id: string;
  name: string;
  price: number;
  duration: number;
  rating: number;
  reviews: number;
  gradient: string;
  sellerSlug: string;
  sellerName: string;
  categorySlug: string;
  description: string;
}

export const serviceCatalog: CatalogService[] = [
  {
    id: "b_s1",
    name: "Ayurvedic Consultation (30 min)",
    price: 500,
    duration: 30,
    rating: 4.8,
    reviews: 64,
    gradient: "from-secondary-500 to-secondary-700",
    sellerSlug: "greenleaf-ayurveda",
    sellerName: "Greenleaf Ayurveda Clinic",
    categorySlug: "wellness-ayurveda",
    description: "A one-on-one consultation to assess your dosha and recommend a personalised wellness plan.",
  },
  {
    id: "b_s2",
    name: "Full Body Massage Therapy",
    price: 1200,
    duration: 60,
    rating: 4.7,
    reviews: 39,
    gradient: "from-secondary-400 to-primary-400",
    sellerSlug: "greenleaf-ayurveda",
    sellerName: "Greenleaf Ayurveda Clinic",
    categorySlug: "wellness-ayurveda",
    description: "A traditional Abhyanga massage using warm herbal oils to relieve stress and improve circulation.",
  },
  {
    id: "svc_tailor1",
    name: "Home Tailoring — Kurta Stitching",
    price: 450,
    duration: 45,
    rating: 4.5,
    reviews: 34,
    gradient: "from-primary-500 to-primary-700",
    sellerSlug: "stitch-studio-tailoring",
    sellerName: "Stitch Studio",
    categorySlug: "tailoring-fashion",
    description: "Custom kurta stitching from your own fabric, with measurements taken at your doorstep.",
  },
  {
    id: "svc_repair1",
    name: "Electronics Doorstep Repair",
    price: 299,
    duration: 40,
    rating: 4.4,
    reviews: 61,
    gradient: "from-slate-600 to-slate-800",
    sellerSlug: "urban-fix-repairs",
    sellerName: "Urban Fix Repairs",
    categorySlug: "repair-services",
    description: "Diagnostic and repair visit for phones, laptops, and small appliances — parts billed separately.",
  },
];

export function getServiceById(id: string) {
  return serviceCatalog.find((s) => s.id === id) ?? null;
}

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug) ?? null;
}

export function getCategoryListings(slug: string) {
  return {
    artisans: Object.values(artisanProfiles).filter((a) => a.categorySlug === slug),
    businesses: Object.values(businessProfiles).filter((b) => b.categorySlug === slug),
    products: productCatalog.filter((p) => p.categorySlug === slug),
    services: serviceCatalog.filter((s) => s.categorySlug === slug),
  };
}

// ---------------------------------------------------------------------------
// Reviews (shared sample set used across product / service / profile pages)
// ---------------------------------------------------------------------------

export const sampleReviews = [
  { id: "r1", name: "Ananya Sharma", rating: 5, comment: "Exactly as described, and arrived beautifully packaged. Will order again.", date: "2026-07-12" },
  { id: "r2", name: "Priya Menon", rating: 4.5, comment: "Great quality for the price. Delivery took a couple of days longer than expected.", date: "2026-06-29" },
  { id: "r3", name: "Rahul Verma", rating: 5, comment: "The seller was responsive and happy to answer questions before I ordered.", date: "2026-06-14" },
  { id: "r4", name: "Kavita Rao", rating: 4, comment: "Good experience overall — would recommend to anyone looking for authentic local sellers.", date: "2026-05-30" },
] as const;

// ---------------------------------------------------------------------------
// Unified search index
// ---------------------------------------------------------------------------

export type SearchResult =
  | { kind: "product"; item: CatalogProduct }
  | { kind: "service"; item: CatalogService }
  | { kind: "artisan"; item: ArtisanProfile }
  | { kind: "business"; item: BusinessProfile };

export function searchCatalog(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: SearchResult[] = [];

  for (const p of productCatalog) {
    if (p.name.toLowerCase().includes(q) || p.sellerName.toLowerCase().includes(q)) {
      results.push({ kind: "product", item: p });
    }
  }
  for (const s of serviceCatalog) {
    if (s.name.toLowerCase().includes(q) || s.sellerName.toLowerCase().includes(q)) {
      results.push({ kind: "service", item: s });
    }
  }
  for (const a of Object.values(artisanProfiles)) {
    if (a.name.toLowerCase().includes(q) || a.craft.toLowerCase().includes(q) || a.location.toLowerCase().includes(q)) {
      results.push({ kind: "artisan", item: a });
    }
  }
  for (const b of Object.values(businessProfiles)) {
    if (b.name.toLowerCase().includes(q) || b.category.toLowerCase().includes(q) || b.location.toLowerCase().includes(q)) {
      results.push({ kind: "business", item: b });
    }
  }

  return results;
}

// Re-export a couple of raw arrays that pages find convenient
export { featuredArtisans, featuredBusinesses, businessProducts, businessServices, artisanProducts };
