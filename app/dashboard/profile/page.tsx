import { PageHeader } from "@/components/dashboard/page-header"
import { ProfileForm } from "@/components/dashboard/profile-form"
import { requireRole } from "@/lib/session"

export default async function ProfilePage() {
  const user = await requireRole(["DONOR", "VOLUNTEER", "ADMIN"])

  return (
    <>
      <PageHeader title="Profile" description="View and update your information." />
      <ProfileForm user={user} />
    </>
  )
}
