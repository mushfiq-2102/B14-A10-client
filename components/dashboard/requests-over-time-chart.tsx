"use client"

import { useState } from "react"
import { cn } from "cn"

import { BarChart } from "@/components/dashboard/bar-chart"
import type { TimePoint } from "@/lib/admin-data"

const PERIODS = [
  { key: "daily", label: "Daily", title: "Requests per day (last 7 days)" },
  {
    key: "weekly",
    label: "Weekly",
    title: "Requests per week (last 8 weeks, weeks start Monday)",
  },
  { key: "monthly", label: "Monthly", title: "Requests per month (last 6 months)" },
] as const

type Period = (typeof PERIODS)[number]["key"]

export function RequestsOverTimeChart({
  data,
}: {
  data: Record<Period, TimePoint[]>
}) {
  const [period, setPeriod] = useState<Period>("daily")
  const active = PERIODS.find((item) => item.key === period) ?? PERIODS[0]

  const toggle = (
    <div role="group" aria-label="Chart period" className="flex gap-1.5">
      {PERIODS.map((item) => (
        <button
          key={item.key}
          type="button"
          aria-pressed={period === item.key}
          onClick={() => setPeriod(item.key)}
          className={cn(
            "rounded-full border px-3.5 py-1 text-sm font-semibold transition-colors",
            period === item.key
              ? "border-crimson bg-crimson text-white"
              : "bg-white text-ink/80 hover:bg-blush"
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  )

  return (
    <BarChart
      title={active.title}
      action={toggle}
      bars={data[period].map((point) => ({
        label: period === "monthly" ? point.label : point.label.slice(5),
        value: point.count,
      }))}
    />
  )
}
