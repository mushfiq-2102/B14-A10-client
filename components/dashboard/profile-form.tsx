"use client"

import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"
import { PencilIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { GeoFields } from "@/components/site/geo-fields"
import { UserAvatar } from "@/components/site/user-avatar"
import { apiFetch, readApiError } from "@/lib/api-client"
import { BLOOD_GROUPS } from "@/lib/blood"
import { uploadAvatar } from "@/lib/imgbb"
import { ROLE_LABELS, type SessionUser } from "@/lib/users"

export function ProfileForm({ user }: { user: SessionUser }) {
  const router = useRouter()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(user.name)
  const [bloodGroup, setBloodGroup] = useState(user.bloodGroup)
  const [geo, setGeo] = useState({ district: user.district, upazila: user.upazila })
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  function resetForm() {
    setName(user.name)
    setBloodGroup(user.bloodGroup)
    setGeo({ district: user.district, upazila: user.upazila })
    setAvatarFile(null)
    setError(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setPending(true)

    try {
      const image = avatarFile ? await uploadAvatar(avatarFile) : user.image

      const response = await apiFetch("/api/v1/users/me", {
        method: "PATCH",
        body: JSON.stringify({
          name,
          image,
          bloodGroup,
          district: geo.district,
          upazila: geo.upazila,
        }),
      })

      if (!response.ok) {
        setError(await readApiError(response, "Could not save your profile."))
        return
      }

      // Back to the read-only state after a successful save.
      setEditing(false)
      setAvatarFile(null)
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
    <form onSubmit={handleSubmit} className="rounded-2xl border bg-white p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <UserAvatar name={user.name} image={user.image} className="size-16" />
          <div>
            <p className="font-heading text-xl font-semibold">{user.name}</p>
            <p className="text-sm text-ink/70">{ROLE_LABELS[user.role]}</p>
          </div>
        </div>

        {editing ? (
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={pending}
              onClick={() => {
                resetForm()
                setEditing(false)
              }}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={pending}>
              {pending ? "Saving..." : "Save"}
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            onClick={() => {
              resetForm()
              setEditing(true)
            }}
          >
            <PencilIcon data-icon="inline-start" />
            Edit
          </Button>
        )}
      </div>

      <fieldset disabled={!editing || pending} className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="profile-name">Name</Label>
          <Input
            id="profile-name"
            required
            maxLength={80}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="profile-email">Email</Label>
          {/* The email is never editable, even in edit mode. */}
          <Input id="profile-email" value={user.email} readOnly disabled />
        </div>

        <div className="space-y-2">
          <Label htmlFor="profile-blood-group">Blood group</Label>
          <Select
            id="profile-blood-group"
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
        <div className="space-y-2">
          <Label htmlFor="profile-avatar">Avatar</Label>
          <Input
            id="profile-avatar"
            type="file"
            accept="image/*"
            onChange={(event) => setAvatarFile(event.target.files?.[0] ?? null)}
          />
        </div>

        <GeoFields
          idPrefix="profile"
          district={geo.district}
          upazila={geo.upazila}
          onChange={setGeo}
        />
      </fieldset>

      {error ? (
        <p
          role="alert"
          className="mt-5 rounded-lg bg-rose px-4 py-3 text-sm text-crimson-dark"
        >
          {error}
        </p>
      ) : null}
    </form>
  )
}
