"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ActionMenu, ActionMenuItem } from "@/components/ui/action-menu"
import { UserAvatar } from "@/components/site/user-avatar"
import { apiFetch, readApiError } from "@/lib/api-client"
import { ROLE_LABELS, type Role, type SessionUser } from "@/lib/users"

export function UsersTable({ users }: { users: SessionUser[] }) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)

  async function update(
    userId: string,
    segment: "role" | "status",
    value: Role | "active" | "blocked"
  ) {
    setError(null)
    const response = await apiFetch(`/api/v1/admin/users/${userId}/${segment}`, {
      method: "PATCH",
      body: JSON.stringify({ [segment]: value }),
    })

    if (!response.ok) {
      setError(await readApiError(response, "Could not update the user."))
      return
    }
    router.refresh()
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
              <TableHead>Avatar</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <UserAvatar name={user.name} image={user.image} />
                </TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell className="font-medium">{user.name}</TableCell>
                <TableCell>{ROLE_LABELS[user.role]}</TableCell>
                <TableCell>
                  <Badge
                    className={
                      user.status === "active"
                        ? "bg-sage-soft text-sage"
                        : "bg-rose text-crimson-dark"
                    }
                  >
                    {user.status === "active" ? "Active" : "Blocked"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <ActionMenu label={`Actions for ${user.name}`}>
                    {user.status === "active" ? (
                      <ActionMenuItem
                        onClick={() => update(user.id, "status", "blocked")}
                      >
                        Block
                      </ActionMenuItem>
                    ) : (
                      <ActionMenuItem
                        onClick={() => update(user.id, "status", "active")}
                      >
                        Unblock
                      </ActionMenuItem>
                    )}
                    {user.role === "DONOR" ? (
                      <ActionMenuItem
                        onClick={() => update(user.id, "role", "VOLUNTEER")}
                      >
                        Make volunteer
                      </ActionMenuItem>
                    ) : null}
                    {user.role !== "ADMIN" ? (
                      <ActionMenuItem
                        onClick={() => update(user.id, "role", "ADMIN")}
                      >
                        Make admin
                      </ActionMenuItem>
                    ) : null}
                  </ActionMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
