export const DONATION_STATUSES = [
  "pending",
  "inprogress",
  "done",
  "canceled",
] as const

export type DonationStatus = (typeof DONATION_STATUSES)[number]

export interface DonorInfo {
  id: string
  name: string
  email: string
}

export interface DonationRequest {
  id: string
  requesterId: string
  requesterName: string
  requesterEmail: string
  recipientName: string
  recipientDistrict: string
  recipientUpazila: string
  hospitalName: string
  fullAddress: string
  bloodGroup: string
  donationDate: string
  donationTime: string
  requestMessage: string
  status: DonationStatus
  donor: DonorInfo | null
}

export interface PendingRequestCard {
  id: string
  recipientName: string
  recipientDistrict: string
  recipientUpazila: string
  bloodGroup: string
  donationDate: string
  donationTime: string
}

export interface PaginationInfo {
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
  hasNext: boolean
}

export function isDonationStatus(value: unknown): value is DonationStatus {
  return (
    typeof value === "string" &&
    (DONATION_STATUSES as readonly string[]).includes(value)
  )
}

const asString = (value: unknown) => (typeof value === "string" ? value : "")

export function normalizeDonationRequest(
  value: unknown
): DonationRequest | null {
  if (typeof value !== "object" || value === null) return null
  const item = value as Record<string, unknown>

  if (typeof item.id !== "string" || !isDonationStatus(item.status)) {
    return null
  }

  let donor: DonorInfo | null = null
  if (typeof item.donor === "object" && item.donor !== null) {
    const raw = item.donor as Record<string, unknown>
    donor = {
      id: asString(raw.id),
      name: asString(raw.name),
      email: asString(raw.email),
    }
  }

  return {
    id: item.id,
    requesterId: asString(item.requesterId),
    requesterName: asString(item.requesterName),
    requesterEmail: asString(item.requesterEmail),
    recipientName: asString(item.recipientName),
    recipientDistrict: asString(item.recipientDistrict),
    recipientUpazila: asString(item.recipientUpazila),
    hospitalName: asString(item.hospitalName),
    fullAddress: asString(item.fullAddress),
    bloodGroup: asString(item.bloodGroup),
    donationDate: asString(item.donationDate),
    donationTime: asString(item.donationTime),
    requestMessage: asString(item.requestMessage),
    status: item.status,
    donor,
  }
}

export function normalizePendingCard(value: unknown): PendingRequestCard | null {
  if (typeof value !== "object" || value === null) return null
  const item = value as Record<string, unknown>
  if (typeof item.id !== "string") return null

  return {
    id: item.id,
    recipientName: asString(item.recipientName),
    recipientDistrict: asString(item.recipientDistrict),
    recipientUpazila: asString(item.recipientUpazila),
    bloodGroup: asString(item.bloodGroup),
    donationDate: asString(item.donationDate),
    donationTime: asString(item.donationTime),
  }
}

export function normalizePagination(value: unknown): PaginationInfo {
  const raw = (typeof value === "object" && value !== null ? value : {}) as Record<
    string,
    unknown
  >
  const num = (input: unknown, fallback: number) =>
    typeof input === "number" && Number.isFinite(input) ? input : fallback

  return {
    page: num(raw.page, 1),
    pageSize: num(raw.pageSize, 10),
    totalItems: num(raw.totalItems, 0),
    totalPages: num(raw.totalPages, 0),
    hasNext: raw.hasNext === true,
  }
}

/** "2026-12-24" -> "24 Dec 2026". */
export function formatDonationDate(value: string): string {
  const date = new Date(`${value}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date)
}

/** "14:30" -> "2:30 PM". */
export function formatDonationTime(value: string): string {
  const [hours, minutes] = value.split(":").map(Number)
  if (hours === undefined || minutes === undefined || Number.isNaN(hours)) {
    return value
  }

  const suffix = hours >= 12 ? "PM" : "AM"
  const hour12 = hours % 12 === 0 ? 12 : hours % 12
  return `${hour12}:${String(minutes).padStart(2, "0")} ${suffix}`
}

export const STATUS_LABELS: Record<DonationStatus, string> = {
  pending: "Pending",
  inprogress: "In progress",
  done: "Done",
  canceled: "Canceled",
}
