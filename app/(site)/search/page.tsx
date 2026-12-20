import { DonorSearch } from "@/components/site/donor-search"

export const metadata = {
  title: "Search donors — LifeDrop",
}

export default function SearchPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="section-title">Search donors</h1>
      <p className="section-lead">
        Choose a blood group and an area to find active donors near the patient.
      </p>
      <div className="mt-10">
        <DonorSearch />
      </div>
    </section>
  )
}
