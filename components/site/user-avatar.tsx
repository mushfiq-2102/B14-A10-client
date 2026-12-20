"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "cn"

/** Avatar image with an initial fallback when there is no image or it fails to load. */
export function UserAvatar({
  name,
  image,
  className,
}: {
  name: string
  image?: string | null
  className?: string
}) {
  const [failed, setFailed] = useState(false)
  const imageRef = useRef<HTMLImageElement>(null)

  // A server-rendered image can fail before hydration, so `onError` never
  // fires. Check once on mount whether it already failed to load.
  useEffect(() => {
    const element = imageRef.current
    if (element && element.complete && element.naturalWidth === 0) {
      setFailed(true)
    }
  }, [image])
  const initial = name.trim().charAt(0).toUpperCase() || "?"

  if (image && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        ref={imageRef}
        src={image}
        alt={`${name}'s avatar`}
        onError={() => setFailed(true)}
        className={cn(
          "size-9 shrink-0 overflow-hidden rounded-full object-cover",
          className
        )}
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
