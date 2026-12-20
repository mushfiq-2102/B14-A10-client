"use client"

import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { GeoFields } from "@/components/site/geo-fields"
import { apiFetch, readApiError } from "@/lib/api-client"
import { BLOOD_GROUPS } from "@/lib/blood"
import type { DonationRequest } from "@/lib/donation-requests"

interface Props {
  mode: "create" | "edit"
  requester: { name: string; email: string }
  request?: DonationRequest
  redirectTo: string
}

export function DonationRequestForm({
  mode,
  requester,
  request,
  redirectTo,
}: Props) {
  const router = useRouter()
  const [recipientName, setRecipientName] = useState(request?.recipientName ?? "")
  const [geo, setGeo] = useState({
    district: request?.recipientDistrict ?? "",
    upazila: request?.recipientUpazila ?? "",
  })
  const [hospitalName, setHospitalName] = useState(request?.hospitalName ?? "")
  const [fullAddress, setFullAddress] = useState(request?.fullAddress ?? "")
  const [bloodGroup, setBloodGroup] = useState(request?.bloodGroup ?? "")
  const [donationDate, setDonationDate] = useState(request?.donationDate ?? "")
  const [donationTime, setDonationTime] = useState(request?.donationTime ?? "")
  const [requestMessage, setRequestMessage] = useState(
    request?.requestMessage ?? ""
  )
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setPending(true)

    try {
      const response = await apiFetch(
        mode === "create"
          ? "/api/v1/donation-requests"
          : `/api/v1/donation-requests/${request?.id}`,
        {
          method: mode === "create" ? "POST" : "PATCH",
          body: JSON.stringify({
            recipientName,
            recipientDistrict: geo.district,
            recipientUpazila: geo.upazila,
            hospitalName,
            fullAddress,
            bloodGroup,
            donationDate,
            donationTime,
            requestMessage,
          }),
        }
      )

      if (!response.ok) {
        setError(
          await readApiError(response, "Could not save the donation request.")
        )
        return
      }

      router.push(redirectTo)
      router.refresh()
    } catch {
      setError("Could not reach the server. Please try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 rounded-2xl border bg-white p-6 md:grid-cols-2"
    >
      <div className="space-y-2">
        <Label htmlFor="requester-name">Requester name</Label>
        <Input id="requester-name" value={requester.name} readOnly />
      </div>
      <div className="space-y-2">
        <Label htmlFor="requester-email">Requester email</Label>
        <Input id="requester-email" value={requester.email} readOnly />
      </div>

      <div className="space-y-2">
        <Label htmlFor="recipient-name">Recipient name</Label>
        <Input
          id="recipient-name"
          required
          maxLength={80}
          value={recipientName}
          onChange={(event) => setRecipientName(event.target.value)}
        />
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
        idPrefix="recipient"
        district={geo.district}
        upazila={geo.upazila}
        onChange={setGeo}
        districtLabel="Recipient district"
        upazilaLabel="Recipient upazila"
      />

      <div className="space-y-2">
        <Label htmlFor="hospital-name">Hospital name</Label>
        <Input
          id="hospital-name"
          required
          maxLength={120}
          placeholder="Dhaka Medical College Hospital"
          value={hospitalName}
          onChange={(event) => setHospitalName(event.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="full-address">Full address line</Label>
        <Input
          id="full-address"
          required
          maxLength={200}
          placeholder="Zahir Raihan Rd, Dhaka"
          value={fullAddress}
          onChange={(event) => setFullAddress(event.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="donation-date">Donation date</Label>
        <Input
          id="donation-date"
          type="date"
          required
          value={donationDate}
          onChange={(event) => setDonationDate(event.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="donation-time">Donation time</Label>
        <Input
          id="donation-time"
          type="time"
          required
          value={donationTime}
          onChange={(event) => setDonationTime(event.target.value)}
        />
      </div>

      <div className="space-y-2 md:col-span-2">
        <Label htmlFor="request-message">Request message</Label>
        <Textarea
          id="request-message"
          required
          maxLength={1000}
          placeholder="Explain in detail why blood is needed."
          value={requestMessage}
          onChange={(event) => setRequestMessage(event.target.value)}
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

      <div className="md:col-span-2">
        <Button type="submit" size="lg" disabled={pending}>
          {pending
            ? "Saving..."
            : mode === "create"
              ? "Request"
              : "Update donation request"}
        </Button>
      </div>
    </form>
  )
}
