import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard, Heart, Package, MessageSquare, Bell, UserCircle,
  Palette, Image as ImageIcon, BarChart3, IndianRupee, Star, Users,
  Store, Wrench, Tag, CalendarDays, ShieldCheck, FolderTree,
  ClipboardList, FileWarning, Settings, LineChart,
} from "lucide-react";

export type DashboardRole = "customer" | "artisan" | "business" | "admin";

export interface DashboardNavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export const dashboardNav: Record<DashboardRole, DashboardNavItem[]> = {
  customer: [
    { title: "Overview", href: "/customer", icon: LayoutDashboard },
    { title: "Orders", href: "/customer/orders", icon: Package },
    { title: "Wishlist", href: "/customer/wishlist", icon: Heart },
    { title: "Messages", href: "/customer/messages", icon: MessageSquare },
    { title: "Notifications", href: "/customer/notifications", icon: Bell },
    { title: "Profile", href: "/customer/profile", icon: UserCircle },
  ],
  artisan: [
    { title: "Overview", href: "/artisan", icon: LayoutDashboard },
    { title: "Portfolio", href: "/artisan/portfolio", icon: Palette },
    { title: "Products", href: "/artisan/products", icon: ImageIcon },
    { title: "Orders", href: "/artisan/orders", icon: Package },
    { title: "Analytics", href: "/artisan/analytics", icon: BarChart3 },
    { title: "Followers", href: "/artisan/followers", icon: Users },
  ],
  business: [
    { title: "Overview", href: "/business", icon: LayoutDashboard },
    { title: "Products", href: "/business/products", icon: Store },
    { title: "Services", href: "/business/services", icon: Wrench },
    { title: "Offers & Coupons", href: "/business/offers", icon: Tag },
    { title: "Events", href: "/business/events", icon: CalendarDays },
    { title: "Analytics", href: "/business/analytics", icon: LineChart },
  ],
  admin: [
    { title: "Overview", href: "/admin", icon: LayoutDashboard },
    { title: "Users", href: "/admin/users", icon: Users },
    { title: "Businesses", href: "/admin/businesses", icon: Store },
    { title: "Artisans", href: "/admin/artisans", icon: Palette },
    { title: "Products", href: "/admin/products", icon: Package },
    { title: "Categories", href: "/admin/categories", icon: FolderTree },
    { title: "Orders", href: "/admin/orders", icon: ClipboardList },
    { title: "Verification", href: "/admin/verification", icon: ShieldCheck },
    { title: "Reports", href: "/admin/reports", icon: FileWarning },
    { title: "Settings", href: "/admin/settings", icon: Settings },
  ],
};

export const roleLabel: Record<DashboardRole, string> = {
  customer: "Customer",
  artisan: "Artisan Studio",
  business: "Business",
  admin: "Admin",
};
