import { DonationRequestTable } from "@/components/dashboard/donation-request-table"
import { FilterSelect } from "@/components/dashboard/filter-select"
import { ListPagination } from "@/components/dashboard/list-pagination"
import { PageHeader } from "@/components/dashboard/page-header"
import { LinkButton } from "@/components/ui/link-button"
import {
  loadDonationRequests,
  parsePage,
  parseStatus,
} from "@/lib/donation-data"
import { DONATION_STATUSES, STATUS_LABELS } from "@/lib/donation-requests"
import { requireRole } from "@/lib/session"

export default async function MyDonationRequestsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; status?: string }>
}) {
  const user = await requireRole(["DONOR"])
  const query = await searchParams
  const status = parseStatus(query.status)

  const { requests, pagination } = await loadDonationRequests({
    page: parsePage(query.page),
    status,
  })

  return (
    <>
      <PageHeader
        title="My donation requests"
        description="Every request you have created."
        action={
          <FilterSelect
            basePath="/dashboard/my-donation-requests"
            value={status ?? ""}
            options={DONATION_STATUSES.map((value) => ({
              value,
              label: STATUS_LABELS[value],
            }))}
          />
        }
      />

      {requests.length === 0 ? (
        <div className="rounded-2xl border bg-white p-8 text-center">
          <p className="text-ink/70">No donation requests found.</p>
          <LinkButton
            href="/dashboard/create-donation-request"
            className="mt-4"
          >
            Create a donation request
          </LinkButton>
        </div>
      ) : (
        <DonationRequestTable
          requests={requests}
          viewer={{ id: user.id, role: user.role }}
        />
      )}

      <ListPagination
        pagination={pagination}
        basePath="/dashboard/my-donation-requests"
        params={{ status }}
      />
    </>
  )
}
