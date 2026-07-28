export const siteConfig = {
  name: "Local Connect",
  tagline: "Discover Local. Support Local.",
  description:
    "India's marketplace for local businesses and artisans. Find nearby shops, handmade products, and trusted local services near you.",
  url: "https://localconnect.in",
  ogImage: "/og-image.png",
  links: {
    twitter: "https://twitter.com/localconnect",
    instagram: "https://instagram.com/localconnect",
    facebook: "https://facebook.com/localconnect",
    linkedin: "https://linkedin.com/company/localconnect",
  },
  contact: {
    email: "hello@localconnect.in",
    supportEmail: "support@localconnect.in",
    phone: "+91 80 4718 2600",
  },
};

export const mainNav = [
  { title: "Explore", href: "/explore" },
  { title: "Categories", href: "/categories" },
  { title: "How it works", href: "/how-it-works" },
  { title: "About", href: "/about" },
];

export const footerNav = {
  marketplace: [
    { title: "Explore", href: "/explore" },
    { title: "Categories", href: "/categories" },
    { title: "Featured Artisans", href: "/explore?type=artisans" },
    { title: "Featured Businesses", href: "/explore?type=businesses" },
    { title: "Trending Products", href: "/explore?sort=trending" },
  ],
  sell: [
    { title: "Become an Artisan", href: "/register?role=artisan" },
    { title: "List Your Business", href: "/register?role=business" },
    { title: "Seller Resources", href: "/help" },
    { title: "Pricing & Fees", href: "/help#pricing" },
  ],
  support: [
    { title: "Help Center", href: "/help" },
    { title: "FAQ", href: "/faq" },
    { title: "Contact Us", href: "/contact" },
    { title: "Order Tracking", href: "/customer/orders" },
  ],
  company: [
    { title: "About Us", href: "/about" },
    { title: "Privacy Policy", href: "/privacy" },
    { title: "Terms of Service", href: "/terms" },
  ],
};

export const categories = [
  { name: "Handloom & Textiles", slug: "handloom-textiles", icon: "Shirt", count: 1284, color: "primary" },
  { name: "Pottery & Ceramics", slug: "pottery-ceramics", icon: "Amphora", count: 642, color: "accent" },
  { name: "Jewellery", slug: "jewellery", icon: "Gem", count: 958, color: "secondary" },
  { name: "Home & Living", slug: "home-living", icon: "Home", count: 1502, color: "primary" },
  { name: "Food & Spices", slug: "food-spices", icon: "Soup", count: 873, color: "accent" },
  { name: "Wellness & Ayurveda", slug: "wellness-ayurveda", icon: "Leaf", count: 421, color: "secondary" },
  { name: "Art & Paintings", slug: "art-paintings", icon: "Palette", count: 566, color: "primary" },
  { name: "Repair Services", slug: "repair-services", icon: "Wrench", count: 389, color: "accent" },
  { name: "Salons & Grooming", slug: "salons-grooming", icon: "Scissors", count: 712, color: "secondary" },
  { name: "Tailoring & Fashion", slug: "tailoring-fashion", icon: "Ruler", count: 498, color: "primary" },
  { name: "Bakery & Sweets", slug: "bakery-sweets", icon: "Cake", count: 634, color: "accent" },
  { name: "Woodwork & Furniture", slug: "woodwork-furniture", icon: "Hammer", count: 275, color: "secondary" },
] as const;
