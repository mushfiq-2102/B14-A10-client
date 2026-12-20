"use client"

import { authClient } from "@/lib/auth-client"

// Browser-side helper for private API calls. It requests a short-lived JWT
// with the session cookie and sends it as a Bearer token.

let cachedToken: { value: string; expiresAt: number } | null = null

async function getToken(): Promise<string | null> {
  if (cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.value
  }

  const response = await fetch("/api/v1/auth/token", { cache: "no-store" })
  if (!response.ok) {
    return null
  }

  const body = await response.json().catch(() => null)
  if (typeof body?.token !== "string") {
    return null
  }

  const ttlSeconds = typeof body.expiresIn === "number" ? body.expiresIn : 600
  // Refresh a minute early so a token never expires mid-request.
  cachedToken = {
    value: body.token,
    expiresAt: Date.now() + Math.max(ttlSeconds - 60, 30) * 1000,
  }
  return cachedToken.value
}

export function clearApiToken() {
  cachedToken = null
}

export async function apiFetch(path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers)
  headers.set("accept", "application/json")
  if (init.body && !headers.has("content-type")) {
    headers.set("content-type", "application/json")
  }

  const token = await getToken()
  if (token) {
    headers.set("authorization", `Bearer ${token}`)
  }

  return fetch(path, { ...init, headers, cache: "no-store" })
}

/** Reads the `{ error: { message } }` envelope, with a fallback message. */
export async function readApiError(
  response: Response,
  fallback: string
): Promise<string> {
  const body = await response.json().catch(() => null)
  return typeof body?.error?.message === "string" ? body.error.message : fallback
}

export async function signOutUser() {
  clearApiToken()
  await authClient.signOut()
}
