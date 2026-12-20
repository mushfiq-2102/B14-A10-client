"use client"

import { useState, type FormEvent } from "react"
import { MailIcon, MapPinIcon, SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { GeoFields } from "@/components/site/geo-fields"
import { UserAvatar } from "@/components/site/user-avatar"
import { BLOOD_GROUPS } from "@/lib/blood"

interface Donor {
  id: string
  name: string
  email: string
  image: string | null
  bloodGroup: string
  district: string
  upazila: string
}

export function DonorSearch() {
  const [bloodGroup, setBloodGroup] = useState("")
  const [geo, setGeo] = useState({ district: "", upazila: "" })
  // `null` until the first search: the page shows no donors by default.
  const [donors, setDonors] = useState<Donor[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setPending(true)

    try {
      const params = new URLSearchParams({
        bloodGroup,
        district: geo.district,
        upazila: geo.upazila,
      })
      const response = await fetch(`/api/v1/donors?${params}`, {
        cache: "no-store",
      })
      const body = await response.json().catch(() => null)

      if (!response.ok || !Array.isArray(body?.data)) {
        setError("Could not search donors. Please try again.")
        return
      }

      setDonors(body.data as Donor[])
    } catch {
      setError("Could not reach the server. Please try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-2xl border bg-white p-6 md:grid-cols-2 lg:grid-cols-4 lg:items-end"
      >
        <div className="space-y-2">
          <Label htmlFor="search-blood-group">Blood group</Label>
          <Select
            id="search-blood-group"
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
          idPrefix="search"
          district={geo.district}
          upazila={geo.upazila}
          onChange={setGeo}
        />
        <Button type="submit" size="lg" disabled={pending}>
          <SearchIcon data-icon="inline-start" />
          {pending ? "Searching..." : "Search"}
        </Button>
      </form>

      {error ? (
        <p role="alert" className="mt-6 rounded-lg bg-rose px-4 py-3 text-sm text-crimson-dark">
          {error}
        </p>
      ) : null}

      {donors !== null ? (
        <section aria-live="polite" className="mt-10">
          <h2 className="font-heading text-2xl font-semibold">
            {donors.length === 0
              ? "No donors found"
              : `${donors.length} donor${donors.length === 1 ? "" : "s"} found`}
          </h2>
          {donors.length === 0 ? (
            <p className="mt-2 text-ink/70">
              Try a different blood group or area.
            </p>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {donors.map((donor) => (
                <article
                  key={donor.id}
                  className="flex h-full items-center gap-4 rounded-2xl border bg-white p-5"
                >
                  <UserAvatar
                    name={donor.name}
                    image={donor.image}
                    className="size-14"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-heading text-lg font-semibold">
                      {donor.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 truncate text-sm text-ink/70">
                      <MailIcon className="size-3.5 shrink-0" aria-hidden="true" />
                      {donor.email}
                    </p>
                    <p className="flex items-center gap-1.5 truncate text-sm text-ink/70">
                      <MapPinIcon className="size-3.5 shrink-0" aria-hidden="true" />
                      {donor.upazila}, {donor.district}
                    </p>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-crimson text-sm font-semibold text-white">
                    {donor.bloodGroup}
                  </span>
                </article>
              ))}
            </div>
          )}
        </section>
      ) : null}
    </div>
  )
}
