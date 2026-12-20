import { DonationRequestTable } from "@/components/dashboard/donation-request-table"
import { FilterSelect } from "@/components/dashboard/filter-select"
import { ListPagination } from "@/components/dashboard/list-pagination"
import { PageHeader } from "@/components/dashboard/page-header"
import {
  loadDonationRequests,
  parsePage,
  parseStatus,
} from "@/lib/donation-data"
import { DONATION_STATUSES, STATUS_LABELS } from "@/lib/donation-requests"
import { requireRole } from "@/lib/session"

export default async function AllBloodDonationRequestPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; status?: string }>
}) {
  const user = await requireRole(["ADMIN", "VOLUNTEER"])
  const query = await searchParams
  const status = parseStatus(query.status)

  const { requests, pagination } = await loadDonationRequests({
    page: parsePage(query.page),
    status,
  })

  return (
    <>
      <PageHeader
        title="All blood donation requests"
        description={
          user.role === "ADMIN"
            ? "Manage every donation request."
            : "Review requests and update their status."
        }
        action={
          <FilterSelect
            basePath="/dashboard/all-blood-donation-request"
            value={status ?? ""}
            options={DONATION_STATUSES.map((value) => ({
              value,
              label: STATUS_LABELS[value],
            }))}
          />
        }
      />

      {requests.length === 0 ? (
        <p className="rounded-2xl border bg-white p-8 text-center text-ink/70">
          No donation requests found.
        </p>
      ) : (
        <DonationRequestTable
          requests={requests}
          viewer={{ id: user.id, role: user.role }}
        />
      )}

      <ListPagination
        pagination={pagination}
        basePath="/dashboard/all-blood-donation-request"
        params={{ status }}
      />
    </>
  )
}
