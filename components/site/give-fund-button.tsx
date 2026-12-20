"use client"

import { useState, type FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Modal } from "@/components/ui/modal"
import { apiFetch, readApiError } from "@/lib/api-client"

export function GiveFundButton() {
  const [open, setOpen] = useState(false)
  const [amount, setAmount] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setPending(true)

    try {
      const response = await apiFetch("/api/v1/fundings/init", {
        method: "POST",
        body: JSON.stringify({ amount: Number(amount) }),
      })
      const body = await response.json().catch(() => null)

      if (!response.ok || typeof body?.url !== "string") {
        setError(
          typeof body?.error?.message === "string"
            ? body.error.message
            : await readApiError(response, "Could not start the payment.")
        )
        return
      }

      // Hand off to the SSLCommerz hosted checkout page.
      window.location.href = body.url
    } catch {
      setError("Could not reach the server. Please try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <Button size="lg" onClick={() => setOpen(true)}>
        Give fund
      </Button>
      <Modal
        open={open}
        title="Give fund"
        description="Your contribution helps us run the organization."
        onClose={() => setOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fund-amount">Amount (BDT)</Label>
            <Input
              id="fund-amount"
              type="number"
              inputMode="decimal"
              min={1}
              max={500000}
              step="0.01"
              required
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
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
              {pending ? "Redirecting..." : "Pay with SSLCommerz"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  )
}
