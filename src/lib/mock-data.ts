export const featuredArtisans = [
  {
    id: "a1",
    slug: "meera-handlooms",
    name: "Meera Devi",
    craft: "Banarasi Silk Weaving",
    location: "Varanasi, UP",
    rating: 4.9,
    reviews: 312,
    followers: 2840,
    years: 22,
    gradient: "from-primary-500 to-secondary-500",
    verified: true,
  },
  {
    id: "a2",
    slug: "arjun-pottery-studio",
    name: "Arjun Prajapati",
    craft: "Blue Pottery",
    location: "Jaipur, Rajasthan",
    rating: 4.8,
    reviews: 187,
    followers: 1560,
    years: 15,
    gradient: "from-accent-500 to-primary-500",
    verified: true,
  },
  {
    id: "a3",
    slug: "lakshmi-silver-jewels",
    name: "Lakshmi Narayan",
    craft: "Kolhapuri Silver Jewellery",
    location: "Kolhapur, Maharashtra",
    rating: 5.0,
    reviews: 96,
    followers: 980,
    years: 9,
    gradient: "from-secondary-500 to-accent-500",
    verified: true,
  },
  {
    id: "a4",
    slug: "hassan-woodcraft",
    name: "Hassan Khatri",
    craft: "Sheesham Woodcarving",
    location: "Saharanpur, UP",
    rating: 4.7,
    reviews: 143,
    followers: 1120,
    years: 18,
    gradient: "from-primary-600 to-accent-400",
    verified: false,
  },
] as const;

export const featuredBusinesses = [
  {
    id: "b1",
    slug: "spice-route-kanpur",
    name: "Spice Route Traders",
    category: "Food & Spices",
    location: "Kanpur, UP",
    rating: 4.6,
    reviews: 421,
    distanceKm: 1.2,
    gradient: "from-accent-500 to-warning",
  },
  {
    id: "b2",
    slug: "greenleaf-ayurveda",
    name: "Greenleaf Ayurveda Clinic",
    category: "Wellness",
    location: "Kanpur, UP",
    rating: 4.8,
    reviews: 268,
    distanceKm: 2.4,
    gradient: "from-secondary-500 to-secondary-700",
  },
  {
    id: "b3",
    slug: "stitch-studio-tailoring",
    name: "Stitch Studio",
    category: "Tailoring & Fashion",
    location: "Kanpur, UP",
    rating: 4.5,
    reviews: 156,
    distanceKm: 0.8,
    gradient: "from-primary-500 to-primary-700",
  },
  {
    id: "b4",
    slug: "urban-fix-repairs",
    name: "Urban Fix Repairs",
    category: "Repair Services",
    location: "Kanpur, UP",
    rating: 4.4,
    reviews: 203,
    distanceKm: 3.1,
    gradient: "from-slate-600 to-slate-800",
  },
] as const;

export const trendingProducts = [
  { id: "p1", name: "Handwoven Banarasi Silk Saree", seller: "Meera Devi", price: 8499, originalPrice: 10999, rating: 4.9, gradient: "from-primary-500 to-secondary-400" },
  { id: "p2", name: "Blue Pottery Dinner Set (12 pc)", seller: "Arjun Prajapati", price: 3299, originalPrice: 3999, rating: 4.8, gradient: "from-accent-400 to-primary-400" },
  { id: "p3", name: "Silver Filigree Jhumkas", seller: "Lakshmi Narayan", price: 1899, originalPrice: null, rating: 5.0, gradient: "from-secondary-400 to-accent-400" },
  { id: "p4", name: "Sheesham Wood Carved Jewellery Box", seller: "Hassan Khatri", price: 2149, originalPrice: 2599, rating: 4.7, gradient: "from-primary-600 to-accent-300" },
  { id: "p5", name: "Organic Kashmiri Saffron (5g)", seller: "Spice Route Traders", price: 649, originalPrice: 799, rating: 4.6, gradient: "from-accent-500 to-warning" },
  { id: "p6", name: "Hand-Block Printed Cotton Kurta", seller: "Meera Devi", price: 1299, originalPrice: null, rating: 4.7, gradient: "from-secondary-500 to-primary-300" },
] as const;

export const nearbyShops = [
  { id: "n1", name: "Kanpur Handicrafts Emporium", category: "Home & Living", distanceKm: 0.6, openNow: true },
  { id: "n2", name: "The Tailor's Corner", category: "Tailoring", distanceKm: 0.9, openNow: true },
  { id: "n3", name: "Ganga Sweets & Bakery", category: "Bakery & Sweets", distanceKm: 1.1, openNow: false },
  { id: "n4", name: "Fix-It Electronics Repair", category: "Repair Services", distanceKm: 1.4, openNow: true },
] as const;

export const testimonials = [
  {
    id: "t1",
    name: "Ananya Sharma",
    role: "Customer, Delhi",
    quote:
      "I found a weaver in Varanasi through Local Connect and ordered a saree directly from her. Knowing exactly whose hands made it changed how I shop.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Arjun Prajapati",
    role: "Artisan, Jaipur",
    quote:
      "My blue pottery studio used to rely only on tourist footfall. Now I get orders from across the country and can plan my kiln schedule around real demand.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Rina Kapoor",
    role: "Business Owner, Kanpur",
    quote:
      "Local Connect's dashboard gives me the same analytics I'd expect from a big e-commerce platform, but my customers are all from my own neighbourhood.",
    rating: 4.5,
  },
] as const;

export const platformStats = [
  { label: "Local sellers onboarded", value: 18400, suffix: "+" },
  { label: "Cities across India", value: 240, suffix: "+" },
  { label: "Orders delivered", value: 612000, suffix: "+" },
  { label: "Average seller rating", value: 4.7, suffix: "/5", decimals: 1 },
] as const;
