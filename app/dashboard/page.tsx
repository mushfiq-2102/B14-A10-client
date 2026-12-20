import { ClipboardListIcon, HandCoinsIcon, UsersIcon } from "lucide-react"

import { BarChart } from "@/components/dashboard/bar-chart"
import { DonationRequestTable } from "@/components/dashboard/donation-request-table"
import { StatCard } from "@/components/dashboard/stat-card"
import { LinkButton } from "@/components/ui/link-button"
import { loadDashboardSummary } from "@/lib/admin-data"
import { loadDonationRequests } from "@/lib/donation-data"
import { STATUS_LABELS, DONATION_STATUSES } from "@/lib/donation-requests"
import { formatTaka } from "@/lib/funding-data"
import { requireRole } from "@/lib/session"

export default async function DashboardHomePage() {
  const user = await requireRole(["DONOR", "VOLUNTEER", "ADMIN"])

  const welcome = (
    <div className="mb-8 rounded-2xl bg-crimson p-6 text-white sm:p-8">
      <h1 className="font-heading text-2xl font-semibold sm:text-3xl">
        Welcome, {user.name}!
      </h1>
      <p className="mt-2 text-white/80">
        Thank you for being part of the LifeDrop community.
      </p>
    </div>
  )

  if (user.role === "DONOR") {
    // The donor's three most recent requests; the section is hidden if none.
    const { requests } = await loadDonationRequests({ page: 1, pageSize: 3 })

    return (
      <>
        {welcome}
        {requests.length > 0 ? (
          <section>
            <h2 className="mb-4 font-heading text-xl font-semibold">
              My recent donation requests
            </h2>
            <DonationRequestTable
              requests={requests}
              viewer={{ id: user.id, role: user.role }}
            />
            <div className="mt-6">
              <LinkButton href="/dashboard/my-donation-requests">
                View my all request
              </LinkButton>
            </div>
          </section>
        ) : null}
      </>
    )
  }

  const summary = await loadDashboardSummary()

  return (
    <>
      {welcome}
      {summary ? (
        <>
          <div className="grid gap-5 md:grid-cols-3">
            <StatCard
              icon={<UsersIcon />}
              value={summary.totalDonors.toLocaleString("en-US")}
              title="Total donors"
            />
            <StatCard
              icon={<HandCoinsIcon />}
              value={formatTaka(summary.totalFundingMinor)}
              title="Total funding"
            />
            <StatCard
              icon={<ClipboardListIcon />}
              value={summary.totalRequests.toLocaleString("en-US")}
              title="Total blood donation requests"
            />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <BarChart
              title="Requests by status"
              bars={DONATION_STATUSES.map((status) => ({
                label: STATUS_LABELS[status],
                value: summary.requestsByStatus[status],
              }))}
            />
            <BarChart
              title="Requests in the last 7 days"
              bars={summary.requestsPerDay.map((day) => ({
                label: day.date.slice(5),
                value: day.count,
              }))}
            />
          </div>
        </>
      ) : (
        <p className="rounded-2xl border bg-white p-8 text-center text-ink/70">
          Statistics are unavailable right now. Please try again shortly.
        </p>
      )}
    </>
  )
}
