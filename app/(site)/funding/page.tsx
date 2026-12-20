import { GiveFundButton } from "@/components/site/give-fund-button"
import { ListPagination } from "@/components/dashboard/list-pagination"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { parsePage } from "@/lib/donation-data"
import {
  formatFundingDate,
  formatTaka,
  loadFundings,
} from "@/lib/funding-data"
import { requireRole } from "@/lib/session"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Funding — LifeDrop",
}

export default async function FundingPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; payment?: string }>
}) {
  await requireRole(["DONOR", "VOLUNTEER", "ADMIN"], { returnTo: "/funding" })

  const query = await searchParams
  const { fundings, pagination } = await loadFundings(parsePage(query.page))

  return (
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="section-title">Funding</h1>
          <p className="section-lead">
            Every contribution helps us keep blood donation free and accessible.
          </p>
        </div>
        <GiveFundButton />
      </div>

      {query.payment === "success" ? (
        <p role="status" className="mt-6 rounded-lg bg-sage-soft px-4 py-3 text-sm text-sage">
          Thank you! Your payment was received.
        </p>
      ) : null}
      {query.payment === "failed" ? (
        <p role="alert" className="mt-6 rounded-lg bg-rose px-4 py-3 text-sm text-crimson-dark">
          The payment was not completed. You have not been charged.
        </p>
      ) : null}

      {fundings.length === 0 ? (
        <p className="mt-10 rounded-2xl border bg-white p-8 text-center text-ink/70">
          No funds have been given yet. Be the first!
        </p>
      ) : (
        <div className="mt-10 rounded-2xl border bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Funding date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {fundings.map((funding) => (
                <TableRow key={funding.id}>
                  <TableCell className="font-medium">{funding.userName}</TableCell>
                  <TableCell>{formatTaka(funding.amountMinor)}</TableCell>
                  <TableCell>{formatFundingDate(funding.paidAt)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <ListPagination pagination={pagination} basePath="/funding" />
    </section>
  )
}
