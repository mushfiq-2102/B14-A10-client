"use client"

import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Modal } from "@/components/ui/modal"
import { apiFetch, readApiError } from "@/lib/api-client"

export function DonateButton({
  requestId,
  donor,
}: {
  requestId: string
  donor: { name: string; email: string }
}) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function handleConfirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setPending(true)

    try {
      const response = await apiFetch(
        `/api/v1/donation-requests/${requestId}/donate`,
        { method: "PATCH" }
      )
      if (!response.ok) {
        setError(await readApiError(response, "Could not confirm the donation."))
        return
      }

      setOpen(false)
      router.refresh()
    } catch {
      setError("Could not reach the server. Please try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <Button size="lg" onClick={() => setOpen(true)}>
        Donate
      </Button>
      <Modal
        open={open}
        title="Confirm your donation"
        description="The requester will see your name and email."
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleConfirm} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="donor-name">Donor name</Label>
            <Input id="donor-name" value={donor.name} readOnly />
          </div>
          <div className="space-y-2">
            <Label htmlFor="donor-email">Donor email</Label>
            <Input id="donor-email" value={donor.email} readOnly />
          </div>
          {error ? (
            <p role="alert" className="rounded-lg bg-rose px-4 py-3 text-sm text-crimson-dark">
              {error}
            </p>
          ) : null}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={pending}>
              {pending ? "Confirming..." : "Confirm"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  )
}
