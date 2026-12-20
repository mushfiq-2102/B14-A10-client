import { CalendarIcon, ClockIcon, MapPinIcon } from "lucide-react"

import { LinkButton } from "@/components/ui/link-button"
import {
  formatDonationDate,
  formatDonationTime,
  type PendingRequestCard,
} from "@/lib/donation-requests"

export function RequestCard({ request }: { request: PendingRequestCard }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border bg-white p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-heading text-xl font-semibold">
          {request.recipientName}
        </h3>
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-crimson font-heading text-lg font-semibold text-white">
          {request.bloodGroup}
        </span>
      </div>

      <ul className="mt-4 flex-1 space-y-2 text-sm text-ink/80">
        <li className="flex items-center gap-2">
          <MapPinIcon className="size-4 text-crimson" aria-hidden="true" />
          {request.recipientUpazila}, {request.recipientDistrict}
        </li>
        <li className="flex items-center gap-2">
          <CalendarIcon className="size-4 text-crimson" aria-hidden="true" />
          {formatDonationDate(request.donationDate)}
        </li>
        <li className="flex items-center gap-2">
          <ClockIcon className="size-4 text-crimson" aria-hidden="true" />
          {formatDonationTime(request.donationTime)}
        </li>
      </ul>

      <LinkButton
        href={`/donation-requests/${request.id}`}
        className="mt-6 w-full"
      >
        View
      </LinkButton>
    </article>
  )
}
