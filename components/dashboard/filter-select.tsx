"use client"

import { useRouter } from "next/navigation"

import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"

/** Status filter that writes `?status=` and returns to page 1. */
export function FilterSelect({
  basePath,
  value,
  options,
  label = "Filter by status",
}: {
  basePath: string
  value: string
  options: { value: string; label: string }[]
  label?: string
}) {
  const router = useRouter()

  return (
    <div className="flex items-center gap-3">
      <Label htmlFor="status-filter" className="shrink-0 text-sm">
        {label}
      </Label>
      <Select
        id="status-filter"
        value={value}
        className="w-44"
        onChange={(event) => {
          const next = event.target.value
          router.push(next ? `${basePath}?status=${next}` : basePath)
        }}
      >
        <option value="">All</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
    </div>
  )
}
