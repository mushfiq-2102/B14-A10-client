import { notFound, redirect } from "next/navigation"

import { DonationRequestForm } from "@/components/dashboard/donation-request-form"
import { PageHeader } from "@/components/dashboard/page-header"
import { loadDonationRequest } from "@/lib/donation-data"
import { requireRole } from "@/lib/session"

export default async function EditDonationRequestPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const user = await requireRole(["DONOR", "ADMIN"])

  const request = await loadDonationRequest(id)
  if (!request) {
    notFound()
  }

  // A donor edits only their own requests; an admin edits any.
  if (user.role === "DONOR" && request.requesterId !== user.id) {
    redirect("/dashboard")
  }

  return (
    <>
      <PageHeader
        title="Edit donation request"
        description="Update the details and save your changes."
      />
      <DonationRequestForm
        mode="edit"
        requester={{ name: request.requesterName, email: request.requesterEmail }}
        request={request}
        redirectTo={
          user.role === "ADMIN"
            ? "/dashboard/all-blood-donation-request"
            : "/dashboard/my-donation-requests"
        }
      />
    </>
  )
}
