"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { dashboardNav, roleLabel, type DashboardRole } from "@/config/dashboard-nav";
import { cn, initials } from "@/lib/utils";

export function DashboardHeader({
  role,
  userName,
}: {
  role: DashboardRole;
  userName: string;
}) {
  const pathname = usePathname();
  const items = dashboardNav[role];
  const current = items.find((i) => i.href === pathname);
  const [open, setOpen] = React.useState(false);

  return (
    <header className="h-16 sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-border bg-background/90 backdrop-blur px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-0">
            <SheetHeader className="h-16 flex-row items-center px-5 border-b border-border space-y-0">
              <SheetTitle className="text-sm">{roleLabel[role]}</SheetTitle>
            </SheetHeader>
            <nav className="p-3 space-y-1">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium",
                    pathname === item.href
                      ? "bg-primary-50 text-primary-700"
                      : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  <item.icon className="h-4.5 w-4.5" />
                  {item.title}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
        <h1 className="text-base sm:text-lg font-semibold">{current?.title ?? roleLabel[role]}</h1>
      </div>

      <div className="hidden md:flex flex-1 max-w-sm">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search..." className="pl-9 h-9 bg-muted/60 border-transparent" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-4.5 w-4.5" />
          <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-accent" />
        </Button>
        <Avatar className="h-9 w-9">
          <AvatarFallback className="text-xs">{initials(userName)}</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
