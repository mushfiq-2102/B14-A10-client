import Link from "next/link"
import { DropletIcon } from "lucide-react"
import { cn } from "cn"

/** One logo style and size, reused by the navbar, sidebar, and footer. */
export function Logo({
  href = "/",
  className,
}: {
  href?: string
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 font-heading text-2xl font-semibold text-ink",
        className
      )}
    >
      <span className="grid size-9 place-items-center rounded-full bg-crimson text-white">
        <DropletIcon className="size-5" aria-hidden="true" />
      </span>
      LifeDrop
    </Link>
  )
}
