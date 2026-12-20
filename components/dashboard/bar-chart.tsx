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
        className="mt-6 flex h-48 items-end gap-3"
      >
        {bars.map((bar) => (
          <div
            key={bar.label}
            className="flex h-full min-w-0 flex-1 flex-col justify-end gap-2"
          >
            <span className="text-center text-sm font-semibold">
              {bar.value}
            </span>
            <div
              className="w-full rounded-t-lg bg-crimson"
              style={{ height: `${Math.max((bar.value / max) * 100, 3)}%` }}
            />
            <span className="truncate text-center text-xs text-ink/70">
              {bar.label}
            </span>
          </div>
        ))}
      </div>
    </figure>
  )
}
