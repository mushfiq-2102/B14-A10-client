import { cn } from "cn"

/** Avatar image with an initial fallback when no image was uploaded. */
export function UserAvatar({
  name,
  image,
  className,
}: {
  name: string
  image?: string | null
  className?: string
}) {
  const initial = name.trim().charAt(0).toUpperCase() || "?"

  if (image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image}
        alt={`${name}'s avatar`}
        className={cn("size-9 shrink-0 rounded-full object-cover", className)}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-full bg-crimson font-heading font-semibold text-white",
        className
      )}
    >
      {initial}
    </span>
  )
}
