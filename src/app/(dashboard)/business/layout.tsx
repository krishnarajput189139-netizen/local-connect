import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { getCurrentProfile } from "@/lib/actions/auth";

export default async function BusinessLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  const userName = profile?.full_name ?? "Demo Business Owner";

  return (
    <DashboardShell role="business" userName={userName}>
      {children}
    </DashboardShell>
  );
}
