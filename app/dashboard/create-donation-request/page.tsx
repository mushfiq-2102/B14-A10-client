import { DonationRequestForm } from "@/components/dashboard/donation-request-form"
import { PageHeader } from "@/components/dashboard/page-header"
import { requireRole } from "@/lib/session"

export default async function CreateDonationRequestPage() {
  const user = await requireRole(["DONOR"])

  return (
    <>
      <PageHeader
        title="Create donation request"
        description="Tell donors who needs blood, where, and when."
      />
      {user.status === "blocked" ? (
        <p
          role="alert"
          className="rounded-2xl bg-rose px-6 py-5 text-crimson-dark"
        >
          Your account is blocked, so you cannot create donation requests.
        </p>
      ) : (
        <DonationRequestForm
          mode="create"
          requester={{ name: user.name, email: user.email }}
          redirectTo="/dashboard/my-donation-requests"
        />
      )}
    </>
  )
}
