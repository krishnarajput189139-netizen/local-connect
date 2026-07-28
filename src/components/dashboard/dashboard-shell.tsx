import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import type { DashboardRole } from "@/config/dashboard-nav";

export function DashboardShell({
  role,
  userName,
  children,
}: {
  role: DashboardRole;
  userName: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-muted/20">
      <DashboardSidebar role={role} />
      <div className="flex-1 min-w-0">
        <DashboardHeader role={role} userName={userName} />
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
