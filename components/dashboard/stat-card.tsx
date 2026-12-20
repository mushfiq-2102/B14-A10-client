import type { ReactNode } from "react"

export function StatCard({
  icon,
  value,
  title,
}: {
  icon: ReactNode
  value: string
  title: string
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border bg-white p-6">
      <span
        aria-hidden="true"
        className="grid size-14 shrink-0 place-items-center rounded-2xl bg-blush text-crimson [&_svg]:size-7"
      >
        {icon}
      </span>
      <div>
        <p className="font-heading text-3xl font-semibold">{value}</p>
        <p className="text-sm text-ink/70">{title}</p>
      </div>
    </div>
  )
}
