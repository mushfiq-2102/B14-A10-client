import { fetchApi } from "@/lib/session"
import {
  isDonationStatus,
  normalizeDonationRequest,
  normalizePagination,
  normalizePendingCard,
  type DonationRequest,
  type DonationStatus,
  type PaginationInfo,
  type PendingRequestCard,
} from "@/lib/donation-requests"

export interface DonationRequestPage {
  requests: DonationRequest[]
  pagination: PaginationInfo
}

export const EMPTY_PAGINATION: PaginationInfo = {
  page: 1,
  pageSize: 10,
  totalItems: 0,
  totalPages: 0,
  hasNext: false,
}

export function parsePage(value: string | string[] | undefined): number {
  const raw = Array.isArray(value) ? value[0] : value
  const parsed = raw ? Number.parseInt(raw, 10) : 1
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1
}

export function parseStatus(
  value: string | string[] | undefined
): DonationStatus | undefined {
  const raw = Array.isArray(value) ? value[0] : value
  return isDonationStatus(raw) ? raw : undefined
}

/** A donor receives their own requests; admin and volunteer receive all. */
export async function loadDonationRequests(options: {
  page?: number
  pageSize?: number
  status?: DonationStatus
}): Promise<DonationRequestPage> {
  const params = new URLSearchParams({
    page: String(options.page ?? 1),
    pageSize: String(options.pageSize ?? 10),
  })
  if (options.status) params.set("status", options.status)

  try {
    const response = await fetchApi(`/api/v1/donation-requests?${params}`)
    if (!response.ok) {
      return { requests: [], pagination: EMPTY_PAGINATION }
    }

    const body = await response.json()
    const requests = Array.isArray(body?.data)
      ? body.data
          .map(normalizeDonationRequest)
          .filter((item: DonationRequest | null): item is DonationRequest =>
            Boolean(item)
          )
      : []

    return { requests, pagination: normalizePagination(body?.pagination) }
  } catch {
    return { requests: [], pagination: EMPTY_PAGINATION }
  }
}

export async function loadPendingRequests(): Promise<PendingRequestCard[]> {
  try {
    const response = await fetchApi("/api/v1/donation-requests/pending")
    if (!response.ok) return []

    const body = await response.json()
    return Array.isArray(body?.data)
      ? body.data
          .map(normalizePendingCard)
          .filter((item: PendingRequestCard | null): item is PendingRequestCard =>
            Boolean(item)
          )
      : []
  } catch {
    return []
  }
}

export async function loadDonationRequest(
  requestId: string
): Promise<DonationRequest | null> {
  try {
    const response = await fetchApi(`/api/v1/donation-requests/${requestId}`)
    if (!response.ok) return null

    const body = await response.json()
    return normalizeDonationRequest(body?.request)
  } catch {
    return null
  }
}
