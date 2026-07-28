"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { dashboardNav, roleLabel, type DashboardRole } from "@/config/dashboard-nav";
import { signOutAction } from "@/lib/actions/auth";

export function DashboardSidebar({ role }: { role: DashboardRole }) {
  const pathname = usePathname();
  const items = dashboardNav[role];

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-border bg-card h-screen sticky top-0">
      <div className="h-16 flex items-center gap-2 px-5 border-b border-border">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-600 to-secondary-600 text-white font-bold text-sm">
            LC
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold">Local Connect</p>
            <p className="text-[11px] text-muted-foreground">{roleLabel[role]}</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-primary-50 text-primary-700"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="h-4.5 w-4.5" />
              {item.title}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-border">
        <form action={signOutAction}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <LogOut className="h-4.5 w-4.5" />
            Log out
          </button>
        </form>
      </div>
    </aside>
  );
}
