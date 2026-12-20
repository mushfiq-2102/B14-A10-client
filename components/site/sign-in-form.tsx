"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { clearApiToken } from "@/lib/api-client"
import { authClient } from "@/lib/auth-client"
import { authPathWithReturn } from "@/lib/auth-redirect"

export function SignInForm({ returnTo }: { returnTo: string }) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setPending(true)

    const formData = new FormData(event.currentTarget)

    try {
      const { error: signInError } = await authClient.signIn.email({
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
      })

      if (signInError) {
        setError(signInError.message ?? "Invalid email or password.")
        return
      }

      // Never reuse a token that belongs to a previous session.
      clearApiToken()
      router.push(returnTo)
      router.refresh()
    } catch {
      setError("Could not reach the server. Please try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </div>

      {error ? (
        <p role="alert" className="rounded-lg bg-rose px-4 py-3 text-sm text-crimson-dark">
          {error}
        </p>
      ) : null}

      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Signing in..." : "Login"}
      </Button>

      <p className="text-center text-sm text-ink/70">
        New here?{" "}
        <Link
          href={authPathWithReturn("/sign-up", returnTo === "/" ? undefined : returnTo)}
          className="font-semibold text-crimson underline underline-offset-2"
        >
          Create an account
        </Link>
      </p>
    </form>
  )
}
