"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { GeoFields } from "@/components/site/geo-fields"
import { clearApiToken } from "@/lib/api-client"
import { authClient } from "@/lib/auth-client"
import { authPathWithReturn } from "@/lib/auth-redirect"
import { BLOOD_GROUPS } from "@/lib/blood"
import { uploadAvatar } from "@/lib/imgbb"

export function SignUpForm({ returnTo }: { returnTo: string }) {
  const router = useRouter()
  const [bloodGroup, setBloodGroup] = useState("")
  const [geo, setGeo] = useState({ district: "", upazila: "" })
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    const formData = new FormData(event.currentTarget)
    const password = String(formData.get("password") ?? "")
    const confirmPassword = String(formData.get("confirm_password") ?? "")
    const avatar = formData.get("avatar")

    if (password !== confirmPassword) {
      setError("Password and confirm password do not match.")
      return
    }
    if (!(avatar instanceof File) || avatar.size === 0) {
      setError("Please choose an avatar image.")
      return
    }

    setPending(true)

    try {
      const image = await uploadAvatar(avatar)

      const { error: signUpError } = await authClient.signUp.email({
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        password,
        image,
        bloodGroup,
        district: geo.district,
        upazila: geo.upazila,
      })

      if (signUpError) {
        setError(signUpError.message ?? "Could not create your account.")
        return
      }

      // Never reuse a token that belongs to a previous session.
      clearApiToken()
      router.push(returnTo)
      router.refresh()
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Could not reach the server. Please try again."
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" autoComplete="name" required maxLength={80} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="avatar">Avatar</Label>
        <Input id="avatar" name="avatar" type="file" accept="image/*" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="blood-group">Blood group</Label>
        <Select
          id="blood-group"
          required
          value={bloodGroup}
          onChange={(event) => setBloodGroup(event.target.value)}
        >
          <option value="">Select blood group</option>
          {BLOOD_GROUPS.map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </Select>
      </div>

      <GeoFields
        idPrefix="signup"
        district={geo.district}
        upazila={geo.upazila}
        onChange={setGeo}
      />

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="confirm-password">Confirm password</Label>
        <Input
          id="confirm-password"
          name="confirm_password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
      </div>

      {error ? (
        <p
          role="alert"
          className="rounded-lg bg-rose px-4 py-3 text-sm text-crimson-dark md:col-span-2"
        >
          {error}
        </p>
      ) : null}

      <div className="space-y-4 md:col-span-2">
        <Button type="submit" size="lg" className="w-full" disabled={pending}>
          {pending ? "Creating account..." : "Register"}
        </Button>
        <p className="text-center text-sm text-ink/70">
          Already have an account?{" "}
          <Link
            href={authPathWithReturn("/sign-in", returnTo === "/" ? undefined : returnTo)}
            className="font-semibold text-crimson underline underline-offset-2"
          >
            Login
          </Link>
        </p>
      </div>
    </form>
  )
}
