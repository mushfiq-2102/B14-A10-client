import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import type { PaginationInfo } from "@/lib/donation-requests"

/** Page links that keep the current filters in the query string. */
export function ListPagination({
  pagination,
  basePath,
  params = {},
}: {
  pagination: PaginationInfo
  basePath: string
  params?: Record<string, string | undefined>
}) {
  if (pagination.totalPages <= 1) return null

  const hrefFor = (page: number) => {
    const search = new URLSearchParams()
    for (const [key, value] of Object.entries(params)) {
      if (value) search.set(key, value)
    }
    search.set("page", String(page))
    return `${basePath}?${search}`
  }

  const pages = Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
  const hasPrevious = pagination.page > 1

  return (
    <Pagination className="mt-6">
      <PaginationContent>
        {hasPrevious ? (
          <PaginationItem>
            <PaginationPrevious href={hrefFor(pagination.page - 1)} />
          </PaginationItem>
        ) : null}
        {pages.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              href={hrefFor(page)}
              isActive={page === pagination.page}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
        {pagination.hasNext ? (
          <PaginationItem>
            <PaginationNext href={hrefFor(pagination.page + 1)} />
          </PaginationItem>
        ) : null}
      </PaginationContent>
    </Pagination>
  )
}
