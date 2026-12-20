"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { MoreVerticalIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"

/** Three-dot dropdown. The menu is fixed-positioned so tables never clip it. */
function ActionMenu({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  const [position, setPosition] = useState<{ top: number; right: number } | null>(
    null
  )
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const open = position !== null

  useEffect(() => {
    if (!open) return

    const close = () => setPosition(null)
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (
        !menuRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        close()
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
    }

    document.addEventListener("mousedown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    window.addEventListener("scroll", close, true)
    window.addEventListener("resize", close)
    return () => {
      document.removeEventListener("mousedown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("scroll", close, true)
      window.removeEventListener("resize", close)
    }
  }, [open])

  return (
    <>
      <Button
        ref={triggerRef}
        type="button"
        variant="ghost"
        size="icon"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => {
          if (open) {
            setPosition(null)
            return
          }
          const rect = triggerRef.current?.getBoundingClientRect()
          if (rect) {
            setPosition({
              top: rect.bottom + 4,
              right: window.innerWidth - rect.right,
            })
          }
        }}
      >
        <MoreVerticalIcon />
      </Button>
      {open ? (
        <div
          ref={menuRef}
          role="menu"
          style={{ top: position.top, right: position.right }}
          className="fixed z-50 w-52 rounded-xl border bg-white p-1 shadow-lg"
          onClick={() => setPosition(null)}
        >
          {children}
        </div>
      ) : null}
    </>
  )
}

function ActionMenuItem({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      role="menuitem"
      className={cn(
        "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-ink transition-colors hover:bg-blush focus-visible:bg-blush focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { ActionMenu, ActionMenuItem }
