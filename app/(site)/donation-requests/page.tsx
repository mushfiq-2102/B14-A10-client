import { RequestCard } from "@/components/site/request-card"
import { loadPendingRequests } from "@/lib/donation-data"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Donation requests — LifeDrop",
}

export default async function DonationRequestsPage() {
  const requests = await loadPendingRequests()

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="section-title">Blood donation requests</h1>
      <p className="section-lead">
        These patients are waiting for a donor. Open a request to see the full
        details and confirm your donation.
      </p>

      {requests.length === 0 ? (
        <p className="mt-10 rounded-2xl border bg-white p-8 text-center text-ink/70">
          There are no pending requests right now. Please check back soon.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {requests.map((request) => (
            <RequestCard key={request.id} request={request} />
          ))}
        </div>
      )}
    </section>
  )
}
