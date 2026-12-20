import { notFound } from "next/navigation"

import { DonateButton } from "@/components/site/donate-button"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { loadDonationRequest } from "@/lib/donation-data"
import {
  formatDonationDate,
  formatDonationTime,
} from "@/lib/donation-requests"
import { requireRole } from "@/lib/session"

export const dynamic = "force-dynamic"

export default async function DonationRequestDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  // Private page: guests are sent to login and return here afterwards.
  const user = await requireRole(["DONOR", "VOLUNTEER", "ADMIN"], {
    returnTo: `/donation-requests/${id}`,
  })

  const request = await loadDonationRequest(id)
  if (!request) {
    notFound()
  }

  const details = [
    { label: "Recipient name", value: request.recipientName },
    { label: "Blood group", value: request.bloodGroup },
    {
      label: "Recipient location",
      value: `${request.recipientUpazila}, ${request.recipientDistrict}`,
    },
    { label: "Hospital", value: request.hospitalName },
    { label: "Full address", value: request.fullAddress },
    { label: "Donation date", value: formatDonationDate(request.donationDate) },
    { label: "Donation time", value: formatDonationTime(request.donationTime) },
    { label: "Requester name", value: request.requesterName },
    { label: "Requester email", value: request.requesterEmail },
  ]

  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="section-title">Donation request</h1>
        <StatusBadge status={request.status} />
      </div>

      <dl className="mt-8 grid gap-x-8 gap-y-5 rounded-2xl border bg-white p-6 sm:grid-cols-2">
        {details.map((item) => (
          <div key={item.label}>
            <dt className="text-xs font-bold tracking-wide text-ink/60 uppercase">
              {item.label}
            </dt>
            <dd className="mt-1 font-medium">{item.value}</dd>
          </div>
        ))}
        <div className="sm:col-span-2">
          <dt className="text-xs font-bold tracking-wide text-ink/60 uppercase">
            Request message
          </dt>
          <dd className="mt-1 leading-7 whitespace-pre-wrap">
            {request.requestMessage}
          </dd>
        </div>
        {request.status === "inprogress" && request.donor ? (
          <div className="sm:col-span-2">
            <dt className="text-xs font-bold tracking-wide text-ink/60 uppercase">
              Donor
            </dt>
            <dd className="mt-1 font-medium">
              {request.donor.name} ({request.donor.email})
            </dd>
          </div>
        ) : null}
      </dl>

      {request.status === "pending" ? (
        <div className="mt-8">
          <DonateButton
            requestId={request.id}
            donor={{ name: user.name, email: user.email }}
          />
        </div>
      ) : null}
    </section>
  )
}
