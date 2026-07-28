import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { getCurrentProfile } from "@/lib/actions/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  const userName = profile?.full_name ?? "Demo Admin";

  return (
    <DashboardShell role="admin" userName={userName}>
      {children}
    </DashboardShell>
  );
}
