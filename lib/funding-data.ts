import { fetchApi } from "@/lib/session"
import { normalizePagination, type PaginationInfo } from "@/lib/donation-requests"
import { EMPTY_PAGINATION } from "@/lib/donation-data"

export interface FundingRow {
  id: string
  userName: string
  amountMinor: number
  paidAt: string
}

export interface FundingPage {
  fundings: FundingRow[]
  pagination: PaginationInfo
}

function normalizeFunding(value: unknown): FundingRow | null {
  if (typeof value !== "object" || value === null) return null
  const item = value as Record<string, unknown>
  const amount = item.amount as { amountMinor?: unknown } | undefined

  if (
    typeof item.id !== "string" ||
    typeof item.userName !== "string" ||
    typeof amount?.amountMinor !== "number" ||
    typeof item.paidAt !== "string"
  ) {
    return null
  }

  return {
    id: item.id,
    userName: item.userName,
    amountMinor: amount.amountMinor,
    paidAt: item.paidAt,
  }
}

export async function loadFundings(page = 1): Promise<FundingPage> {
  try {
    const response = await fetchApi(
      `/api/v1/fundings?page=${page}&pageSize=10`
    )
    if (!response.ok) return { fundings: [], pagination: EMPTY_PAGINATION }

    const body = await response.json()
    const fundings = Array.isArray(body?.data)
      ? body.data
          .map(normalizeFunding)
          .filter((row: FundingRow | null): row is FundingRow => Boolean(row))
      : []

    return { fundings, pagination: normalizePagination(body?.pagination) }
  } catch {
    return { fundings: [], pagination: EMPTY_PAGINATION }
  }
}

export function formatTaka(amountMinor: number): string {
  return `৳${(amountMinor / 100).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`
}

export function formatFundingDate(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(date)
}
