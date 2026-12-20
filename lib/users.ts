export const ROLES = ["DONOR", "VOLUNTEER", "ADMIN"] as const

export type Role = (typeof ROLES)[number]

export type UserStatus = "active" | "blocked"

export function isRole(value: unknown): value is Role {
  return (
    typeof value === "string" && (ROLES as readonly string[]).includes(value)
  )
}

export interface SessionUser {
  id: string
  name: string
  email: string
  role: Role
  status: UserStatus
  image: string | null
  bloodGroup: string
  district: string
  upazila: string
}

/** Validates an API user payload; malformed rows are dropped. */
export function normalizeUser(value: unknown): SessionUser | null {
  if (typeof value !== "object" || value === null) return null
  const user = value as Record<string, unknown>

  if (
    typeof user.id !== "string" ||
    typeof user.name !== "string" ||
    typeof user.email !== "string" ||
    !isRole(user.role)
  ) {
    return null
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status === "blocked" ? "blocked" : "active",
    image: typeof user.image === "string" ? user.image : null,
    bloodGroup: typeof user.bloodGroup === "string" ? user.bloodGroup : "",
    district: typeof user.district === "string" ? user.district : "",
    upazila: typeof user.upazila === "string" ? user.upazila : "",
  }
}

export const ROLE_LABELS: Record<Role, string> = {
  DONOR: "Donor",
  VOLUNTEER: "Volunteer",
  ADMIN: "Admin",
}
