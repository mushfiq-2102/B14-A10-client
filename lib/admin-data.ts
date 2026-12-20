import { fetchApi } from "@/lib/session"
import {
  isDonationStatus,
  normalizePagination,
  type DonationStatus,
  type PaginationInfo,
} from "@/lib/donation-requests"
import { EMPTY_PAGINATION } from "@/lib/donation-data"
import { normalizeUser, type SessionUser, type UserStatus } from "@/lib/users"

export interface DashboardSummary {
  totalDonors: number
  totalRequests: number
  totalFundingMinor: number
  requestsByStatus: Record<DonationStatus, number>
  requestsPerDay: { date: string; count: number }[]
}

const toCount = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) ? value : 0

export async function loadDashboardSummary(): Promise<DashboardSummary | null> {
  try {
    const response = await fetchApi("/api/v1/admin/dashboard/summary")
    if (!response.ok) return null

    const data = (await response.json())?.data
    if (typeof data !== "object" || data === null) return null

    const requestsByStatus: Record<DonationStatus, number> = {
      pending: 0,
      inprogress: 0,
      done: 0,
      canceled: 0,
    }
    for (const [key, value] of Object.entries(data.requestsByStatus ?? {})) {
      if (isDonationStatus(key)) requestsByStatus[key] = toCount(value)
    }

    const requestsPerDay = Array.isArray(data.requestsPerDay)
      ? data.requestsPerDay
          .filter(
            (row: unknown): row is { date: string; count: number } =>
              typeof row === "object" &&
              row !== null &&
              typeof (row as { date?: unknown }).date === "string"
          )
          .map((row: { date: string; count: number }) => ({
            date: row.date,
            count: toCount(row.count),
          }))
      : []

    return {
      totalDonors: toCount(data.totalDonors),
      totalRequests: toCount(data.totalRequests),
      totalFundingMinor: toCount(data.totalFunding?.amountMinor),
      requestsByStatus,
      requestsPerDay,
    }
  } catch {
    return null
  }
}

export interface UserPage {
  users: SessionUser[]
  pagination: PaginationInfo
}

export async function loadUsers(options: {
  page?: number
  pageSize?: number
  status?: UserStatus
}): Promise<UserPage> {
  const params = new URLSearchParams({
    page: String(options.page ?? 1),
    pageSize: String(options.pageSize ?? 10),
  })
  if (options.status) params.set("status", options.status)

  try {
    const response = await fetchApi(`/api/v1/admin/users?${params}`)
    if (!response.ok) return { users: [], pagination: EMPTY_PAGINATION }

    const body = await response.json()
    const users = Array.isArray(body?.data)
      ? body.data
          .map(normalizeUser)
          .filter((user: SessionUser | null): user is SessionUser =>
            Boolean(user)
          )
      : []

    return { users, pagination: normalizePagination(body?.pagination) }
  } catch {
    return { users: [], pagination: EMPTY_PAGINATION }
  }
}

export function parseUserStatus(
  value: string | string[] | undefined
): UserStatus | undefined {
  const raw = Array.isArray(value) ? value[0] : value
  return raw === "active" || raw === "blocked" ? raw : undefined
}
