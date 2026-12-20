"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { EyeIcon, PencilIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { apiFetch, readApiError } from "@/lib/api-client"
import {
  formatDonationDate,
  formatDonationTime,
  type DonationRequest,
} from "@/lib/donation-requests"
import type { Role } from "@/lib/users"

interface Props {
  requests: DonationRequest[]
  viewer: { id: string; role: Role }
}

export function DonationRequestTable({ requests, viewer }: Props) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<DonationRequest | null>(null)

  // Donor: own requests only. Admin: everything. Volunteer: status only.
  const canManage = (request: DonationRequest) =>
    viewer.role === "ADMIN" ||
    (viewer.role === "DONOR" && request.requesterId === viewer.id)

  async function changeStatus(
    request: DonationRequest,
    status: "done" | "canceled"
  ) {
    setError(null)
    setBusyId(request.id)
    try {
      const response = await apiFetch(
        `/api/v1/donation-requests/${request.id}/status`,
        { method: "PATCH", body: JSON.stringify({ status }) }
      )
      if (!response.ok) {
        setError(await readApiError(response, "Could not update the status."))
        return
      }
      router.refresh()
    } finally {
      setBusyId(null)
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return
    setError(null)
    setBusyId(deleteTarget.id)
    try {
      const response = await apiFetch(
        `/api/v1/donation-requests/${deleteTarget.id}`,
        { method: "DELETE" }
      )
      if (!response.ok) {
        setError(await readApiError(response, "Could not delete the request."))
        return
      }
      setDeleteTarget(null)
      router.refresh()
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div>
      {error ? (
        <p
          role="alert"
          className="mb-4 rounded-lg bg-rose px-4 py-3 text-sm text-crimson-dark"
        >
          {error}
        </p>
      ) : null}

      <div className="rounded-2xl border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Recipient</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Blood</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Donor</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map((request) => (
              <TableRow key={request.id}>
                <TableCell className="font-medium">
                  {request.recipientName}
                </TableCell>
                <TableCell>
                  {request.recipientUpazila}, {request.recipientDistrict}
                </TableCell>
                <TableCell className="whitespace-nowrap">
                  {formatDonationDate(request.donationDate)}
                </TableCell>
                <TableCell className="whitespace-nowrap">
                  {formatDonationTime(request.donationTime)}
                </TableCell>
                <TableCell className="font-semibold text-crimson">
                  {request.bloodGroup}
                </TableCell>
                <TableCell>
                  <div className="flex flex-col items-start gap-2">
                    <StatusBadge status={request.status} />
                    {request.status === "inprogress" ? (
                      <div className="flex gap-1.5">
                        <Button
                          size="sm"
                          disabled={busyId === request.id}
                          onClick={() => changeStatus(request, "done")}
                        >
                          Done
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={busyId === request.id}
                          onClick={() => changeStatus(request, "canceled")}
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : null}
                  </div>
                </TableCell>
                <TableCell className="text-sm">
                  {request.status === "inprogress" && request.donor ? (
                    <>
                      <p className="font-medium">{request.donor.name}</p>
                      <p className="text-ink/70">{request.donor.email}</p>
                    </>
                  ) : (
                    <span className="text-ink/50">—</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`View request for ${request.recipientName}`}
                      render={<Link href={`/donation-requests/${request.id}`} />}
                      nativeButton={false}
                    >
                      <EyeIcon />
                    </Button>
                    {canManage(request) ? (
                      <>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Edit request for ${request.recipientName}`}
                          render={
                            <Link
                              href={`/dashboard/donation-requests/${request.id}/edit`}
                            />
                          }
                          nativeButton={false}
                        >
                          <PencilIcon />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Delete request for ${request.recipientName}`}
                          onClick={() => setDeleteTarget(request)}
                        >
                          <Trash2Icon className="text-crimson" />
                        </Button>
                      </>
                    ) : null}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Modal
        open={deleteTarget !== null}
        title="Delete this request?"
        description={
          deleteTarget
            ? `The request for ${deleteTarget.recipientName} will be removed permanently.`
            : undefined
        }
        onClose={() => setDeleteTarget(null)}
      >
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setDeleteTarget(null)}>
            Keep it
          </Button>
          <Button
            disabled={busyId !== null}
            onClick={confirmDelete}
          >
            {busyId ? "Deleting..." : "Yes, delete"}
          </Button>
        </div>
      </Modal>
    </div>
  )
}
