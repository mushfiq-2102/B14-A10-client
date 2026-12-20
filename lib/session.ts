import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { cache } from "react"

import { normalizeUser, type Role, type SessionUser } from "@/lib/users"

const apiUrl = process.env.API_URL ?? "http://localhost:5000"

/**
 * Exchanges the browser's Better Auth cookie for a short-lived JWT access
 * token. The token is requested once per server render.
 */
const getAccessToken = cache(async (): Promise<string | null> => {
  const cookieHeader = (await cookies()).toString()
  if (!cookieHeader) {
    return null
  }

  try {
    const response = await fetch(`${apiUrl}/api/v1/auth/token`, {
      headers: { cookie: cookieHeader, accept: "application/json" },
      cache: "no-store",
    })
    if (!response.ok) {
      return null
    }

    const body = await response.json().catch(() => null)
    return typeof body?.token === "string" ? body.token : null
  } catch {
    return null
  }
})

/**
 * Server-side fetch against the API. Private routes are protected by the JWT,
 * which is sent as a Bearer token. Only usable from Server Components,
 * layouts, and route handlers.
 */
export async function fetchApi(path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers)
  headers.set("accept", "application/json")

  const token = await getAccessToken()
  if (token) {
    headers.set("authorization", `Bearer ${token}`)
  }

  return fetch(`${apiUrl}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  })
}

/**
 * Resolves the current user from the API. The role and status come from the
 * persisted account record, never from client state.
 */
export const getServerSession = cache(
  async (): Promise<SessionUser | null> => {
    try {
      const response = await fetchApi("/api/v1/users/me")
      if (!response.ok) {
        return null
      }

      const body = await response.json().catch(() => null)
      return normalizeUser(body?.data)
    } catch {
      return null
    }
  }
)

/**
 * The one route guard. Guests go to sign-in (keeping the page they wanted);
 * signed-in users whose role is not in `allowed` are sent to `fallback`.
 */
export async function requireRole(
  allowed: Role[],
  options: { fallback?: string; returnTo?: string } = {}
): Promise<SessionUser> {
  const user = await getServerSession()

  if (!user) {
    redirect(
      options.returnTo
        ? `/sign-in?redirect=${encodeURIComponent(options.returnTo)}`
        : "/sign-in"
    )
  }

  if (!allowed.includes(user.role)) {
    redirect(options.fallback ?? "/dashboard")
  }

  return user
}
