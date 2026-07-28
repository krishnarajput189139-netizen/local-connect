export const revenueSeries = [
  { label: "Feb", value: 42000 },
  { label: "Mar", value: 51000 },
  { label: "Apr", value: 47500 },
  { label: "May", value: 63000 },
  { label: "Jun", value: 71500 },
  { label: "Jul", value: 86200 },
];

export const customerOrders = [
  { id: "LC-20260710-00231", item: "Handwoven Banarasi Silk Saree", seller: "Meera Handlooms", status: "shipped", total: 8499, date: "2026-07-10" },
  { id: "LC-20260705-00198", item: "Blue Pottery Dinner Set", seller: "Arjun Pottery Studio", status: "delivered", total: 3299, date: "2026-07-05" },
  { id: "LC-20260701-00164", item: "Home Tailoring — Kurta stitching", seller: "Stitch Studio", status: "confirmed", total: 450, date: "2026-07-01" },
  { id: "LC-20260622-00102", item: "Organic Kashmiri Saffron (5g)", seller: "Spice Route Traders", status: "delivered", total: 649, date: "2026-06-22" },
] as const;

export const customerWishlist = [
  { id: "p3", name: "Silver Filigree Jhumkas", seller: "Lakshmi Narayan", price: 1899, gradient: "from-secondary-400 to-accent-400" },
  { id: "p4", name: "Sheesham Wood Carved Jewellery Box", seller: "Hassan Khatri", price: 2149, gradient: "from-primary-600 to-accent-300" },
  { id: "p6", name: "Hand-Block Printed Cotton Kurta", seller: "Meera Devi", price: 1299, gradient: "from-secondary-500 to-primary-300" },
] as const;

export const customerConversations = [
  { id: "c1", name: "Meera Handlooms", lastMessage: "Yes, the saree can be customised with a gold border.", time: "2h ago", unread: true },
  { id: "c2", name: "Arjun Pottery Studio", lastMessage: "Your dinner set has shipped, tracking attached.", time: "1d ago", unread: false },
  { id: "c3", name: "Stitch Studio", lastMessage: "Please share your measurements when convenient.", time: "3d ago", unread: false },
] as const;

export const customerNotifications = [
  { id: "n1", title: "Order shipped", body: "Your Banarasi silk saree order has shipped.", time: "2h ago", kind: "order_update" },
  { id: "n2", title: "New message", body: "Meera Handlooms replied to your question.", time: "5h ago", kind: "message" },
  { id: "n3", title: "Price drop", body: "An item in your wishlist is now 15% off.", time: "1d ago", kind: "promotion" },
] as const;

export const artisanProducts = [
  { id: "p1", name: "Handwoven Banarasi Silk Saree", price: 8499, stock: 6, status: "active", orders: 42 },
  { id: "p6", name: "Hand-Block Printed Cotton Kurta", price: 1299, stock: 18, status: "active", orders: 27 },
  { id: "p7", name: "Zari Border Dupatta", price: 1899, stock: 0, status: "out_of_stock", orders: 15 },
  { id: "p8", name: "Silk Stole — Festive Collection", price: 2299, stock: 9, status: "draft", orders: 0 },
] as const;

export const artisanOrders = [
  { id: "LC-20260710-00231", customer: "Ananya Sharma", item: "Handwoven Banarasi Silk Saree", qty: 1, total: 8499, status: "shipped" },
  { id: "LC-20260708-00220", customer: "Priya Menon", item: "Hand-Block Printed Cotton Kurta", qty: 2, total: 2598, status: "processing" },
  { id: "LC-20260703-00181", customer: "Rahul Verma", item: "Zari Border Dupatta", qty: 1, total: 1899, status: "delivered" },
] as const;

export const artisanFollowers = [
  { id: "f1", name: "Ananya Sharma", city: "Delhi", since: "Jun 2026" },
  { id: "f2", name: "Priya Menon", city: "Chennai", since: "May 2026" },
  { id: "f3", name: "Rahul Verma", city: "Pune", since: "Apr 2026" },
  { id: "f4", name: "Kavita Rao", city: "Hyderabad", since: "Mar 2026" },
] as const;

export const businessProducts = [
  { id: "b_p1", name: "Kashmiri Saffron (5g)", price: 649, stock: 34, status: "active", orders: 88 },
  { id: "b_p2", name: "Organic Garam Masala (200g)", price: 249, stock: 60, status: "active", orders: 143 },
  { id: "b_p3", name: "Cold-Pressed Mustard Oil (1L)", price: 399, stock: 0, status: "out_of_stock", orders: 51 },
] as const;

export const businessServices = [
  { id: "b_s1", name: "Ayurvedic Consultation (30 min)", price: 500, duration: 30, bookings: 64, status: "active" },
  { id: "b_s2", name: "Full Body Massage Therapy", price: 1200, duration: 60, bookings: 39, status: "active" },
] as const;

export const businessCoupons = [
  { id: "cp1", code: "LOCAL10", type: "percentage", value: 10, used: 156, limit: 500, active: true },
  { id: "cp2", code: "WELCOME50", type: "flat", value: 50, used: 412, limit: 1000, active: true },
  { id: "cp3", code: "SUMMER25", type: "percentage", value: 25, used: 500, limit: 500, active: false },
] as const;

export const businessEvents = [
  { id: "ev1", title: "Weekend Spice Tasting Pop-up", date: "2026-08-02", location: "Kanpur Central Market", attendees: 42 },
  { id: "ev2", title: "Ayurveda Wellness Workshop", date: "2026-08-15", location: "Online", attendees: 118 },
] as const;

export const adminStats = {
  totalUsers: 42800,
  totalSellers: 18400,
  totalOrders: 612000,
  gmv: 284000000,
};

export const adminPendingVerifications = [
  { id: "v1", name: "Rustic Wood Crafts", type: "artisan", docType: "GST", submitted: "2026-07-24" },
  { id: "v2", name: "Sunrise Bakery Co.", type: "business", docType: "Shop License", submitted: "2026-07-23" },
  { id: "v3", name: "Kala Kendra Studio", type: "artisan", docType: "PAN", submitted: "2026-07-22" },
] as const;

export const adminRecentUsers = [
  { id: "u1", name: "Kavita Rao", role: "customer", city: "Hyderabad", joined: "2026-07-25" },
  { id: "u2", name: "Rustic Wood Crafts", role: "artisan", city: "Saharanpur", joined: "2026-07-24" },
  { id: "u3", name: "Sunrise Bakery Co.", role: "business", city: "Pune", joined: "2026-07-23" },
  { id: "u4", name: "Devika Nair", role: "customer", city: "Kochi", joined: "2026-07-22" },
] as const;

export const adminReports = [
  { id: "r1", reason: "Misleading product photos", target: "Kala Kendra Studio", status: "open", date: "2026-07-24" },
  { id: "r2", reason: "Delayed delivery, no response", target: "Urban Fix Repairs", status: "reviewing", date: "2026-07-22" },
] as const;
