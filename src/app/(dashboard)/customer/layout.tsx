import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { getCurrentProfile } from "@/lib/actions/auth";

export default async function CustomerLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  const userName = profile?.full_name ?? "Demo Customer";

  return (
    <DashboardShell role="customer" userName={userName}>
      {children}
    </DashboardShell>
  );
}
