import { FilterSelect } from "@/components/dashboard/filter-select"
import { ListPagination } from "@/components/dashboard/list-pagination"
import { PageHeader } from "@/components/dashboard/page-header"
import { UsersTable } from "@/components/dashboard/users-table"
import { loadUsers, parseUserStatus } from "@/lib/admin-data"
import { parsePage } from "@/lib/donation-data"
import { requireRole } from "@/lib/session"

export default async function AllUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; status?: string }>
}) {
  await requireRole(["ADMIN"])
  const query = await searchParams
  const status = parseUserStatus(query.status)

  const { users, pagination } = await loadUsers({
    page: parsePage(query.page),
    status,
  })

  return (
    <>
      <PageHeader
        title="All users"
        description="Block or unblock accounts and manage roles."
        action={
          <FilterSelect
            basePath="/dashboard/all-users"
            value={status ?? ""}
            options={[
              { value: "active", label: "Active" },
              { value: "blocked", label: "Blocked" },
            ]}
          />
        }
      />

      {users.length === 0 ? (
        <p className="rounded-2xl border bg-white p-8 text-center text-ink/70">
          No users found.
        </p>
      ) : (
        <UsersTable users={users} />
      )}

      <ListPagination
        pagination={pagination}
        basePath="/dashboard/all-users"
        params={{ status }}
      />
    </>
  )
}
