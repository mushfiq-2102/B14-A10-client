"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { LayoutDashboardIcon, LogOutIcon, MenuIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { LinkButton } from "@/components/ui/link-button"
import { Logo } from "@/components/site/logo"
import { UserAvatar } from "@/components/site/user-avatar"
import { signOutUser } from "@/lib/api-client"

interface NavbarUser {
  name: string
  email: string
  image: string | null
}

export function Navbar({ user }: { user: NavbarUser | null }) {
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!dropdownOpen) return

    const onPointerDown = (event: MouseEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setDropdownOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdownOpen(false)
    }
    document.addEventListener("mousedown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("mousedown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [dropdownOpen])

  async function handleSignOut() {
    await signOutUser()
    setDropdownOpen(false)
    router.push("/")
    router.refresh()
  }

  const links = [
    { href: "/donation-requests", label: "Donation Requests" },
    ...(user ? [{ href: "/funding", label: "Funding" }] : []),
  ]

  return (
    <header className="sticky top-0 z-40 border-b bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-ink/80 transition-colors hover:text-crimson"
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={dropdownOpen}
                aria-label="Open account menu"
                onClick={() => setDropdownOpen((value) => !value)}
                className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              >
                <UserAvatar name={user.name} image={user.image} />
              </button>
              {dropdownOpen ? (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-56 rounded-xl border bg-white p-1 shadow-lg"
                >
                  <div className="border-b px-3 py-2">
                    <p className="truncate text-sm font-semibold">{user.name}</p>
                    <p className="truncate text-xs text-ink/70">{user.email}</p>
                  </div>
                  <Link
                    href="/dashboard"
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-blush"
                  >
                    <LayoutDashboardIcon className="size-4" aria-hidden="true" />
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleSignOut}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-crimson hover:bg-blush"
                  >
                    <LogOutIcon className="size-4" aria-hidden="true" />
                    Logout
                  </button>
                </div>
              ) : null}
            </div>
          ) : (
            <LinkButton href="/sign-in">Login</LinkButton>
          )}
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <XIcon /> : <MenuIcon />}
        </Button>
      </div>

      {menuOpen ? (
        <nav
          aria-label="Mobile"
          className="space-y-1 border-t bg-cream px-4 py-3 md:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-blush"
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link
                href="/dashboard"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-blush"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-crimson hover:bg-blush"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/sign-in"
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-crimson hover:bg-blush"
            >
              Login
            </Link>
          )}
        </nav>
      ) : null}
    </header>
  )
}
