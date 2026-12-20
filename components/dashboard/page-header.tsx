import type { ReactNode } from "react"

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-1 text-sm text-ink/70">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  )
}
