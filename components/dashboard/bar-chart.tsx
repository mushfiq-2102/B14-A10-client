/** Accessible CSS bar chart: each bar has a visible value and a text label. */
export function BarChart({
  title,
  bars,
}: {
  title: string
  bars: { label: string; value: number }[]
}) {
  const max = Math.max(1, ...bars.map((bar) => bar.value))

  return (
    <figure className="rounded-2xl border bg-white p-6">
      <figcaption className="font-heading text-lg font-semibold">
        {title}
      </figcaption>
      <div
        role="img"
        aria-label={`${title}: ${bars
          .map((bar) => `${bar.label} ${bar.value}`)
          .join(", ")}`}
        className="mt-6 flex h-56 items-stretch gap-3"
      >
        {bars.map((bar) => (
          <div key={bar.label} className="flex min-w-0 flex-1 flex-col gap-2">
            <span className="shrink-0 text-center text-sm font-semibold">
              {bar.value}
            </span>
            <div className="flex min-h-0 flex-1 items-end">
              <div
                className="w-full rounded-t-lg bg-crimson"
                style={{ height: `${Math.max((bar.value / max) * 100, 3)}%` }}
              />
            </div>
            <span className="shrink-0 truncate text-center text-xs leading-5 text-ink/70">
              {bar.label}
            </span>
          </div>
        ))}
      </div>
    </figure>
  )
}
