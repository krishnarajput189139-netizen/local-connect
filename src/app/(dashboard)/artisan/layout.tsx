import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { getCurrentProfile } from "@/lib/actions/auth";

export default async function ArtisanLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  const userName = profile?.full_name ?? "Demo Artisan";

  return (
    <DashboardShell role="artisan" userName={userName}>
      {children}
    </DashboardShell>
  );
}
