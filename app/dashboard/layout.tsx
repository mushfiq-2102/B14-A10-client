import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { requireRole } from "@/lib/session"

export const dynamic = "force-dynamic"

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Every dashboard route needs a signed-in user; pages narrow it by role.
  const user = await requireRole(["DONOR", "VOLUNTEER", "ADMIN"], {
    returnTo: "/dashboard",
  })

  return <DashboardShell user={user}>{children}</DashboardShell>
}
