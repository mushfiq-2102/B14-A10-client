import { HeartHandshakeIcon, MapPinnedIcon, SearchIcon, ShieldCheckIcon } from "lucide-react"

const FEATURES = [
  {
    icon: SearchIcon,
    title: "Find donors fast",
    text: "Search active donors by blood group, district, and upazila in a few clicks.",
  },
  {
    icon: HeartHandshakeIcon,
    title: "Request and respond",
    text: "Create a donation request, or confirm a donation for someone who needs blood today.",
  },
  {
    icon: MapPinnedIcon,
    title: "Close to home",
    text: "Every request shows the hospital, address, date, and time so donors know exactly where to go.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Safe and moderated",
    text: "Admins and volunteers keep requests accurate and can block misuse.",
  },
]

export function Featured() {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="section-title">Why people choose LifeDrop</h2>
          <p className="section-lead mx-auto">
            A simple, trustworthy way to bring donors and patients together.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <article
                key={feature.title}
                className="flex h-full flex-col rounded-2xl border bg-white p-6"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-blush text-crimson">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink/70">{feature.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
