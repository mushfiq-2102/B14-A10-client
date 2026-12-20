"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState, type ReactNode } from "react"
import {
  ClipboardListIcon,
  HomeIcon,
  LogOutIcon,
  MenuIcon,
  MessageCircleIcon,
  PlusCircleIcon,
  UserIcon,
  UsersIcon,
  XIcon,
  type LucideIcon,
} from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Logo } from "@/components/site/logo"
import { UserAvatar } from "@/components/site/user-avatar"
import { signOutUser } from "@/lib/api-client"
import { ROLE_LABELS, type Role, type SessionUser } from "@/lib/users"

interface NavItem {
  href: string
  label: string
  icon: LucideIcon
}

const NAV_BY_ROLE: Record<Role, NavItem[]> = {
  DONOR: [
    { href: "/dashboard", label: "Dashboard", icon: HomeIcon },
    {
      href: "/dashboard/my-donation-requests",
      label: "My Donation Requests",
      icon: ClipboardListIcon,
    },
    {
      href: "/dashboard/create-donation-request",
      label: "Create Donation Request",
      icon: PlusCircleIcon,
    },
    { href: "/dashboard/profile", label: "Profile", icon: UserIcon },
    { href: "/dashboard/chat", label: "Chat Assistant", icon: MessageCircleIcon },
  ],
  VOLUNTEER: [
    { href: "/dashboard", label: "Dashboard", icon: HomeIcon },
    {
      href: "/dashboard/all-blood-donation-request",
      label: "All Blood Donation Requests",
      icon: ClipboardListIcon,
    },
    { href: "/dashboard/profile", label: "Profile", icon: UserIcon },
    { href: "/dashboard/chat", label: "Chat Assistant", icon: MessageCircleIcon },
  ],
  ADMIN: [
    { href: "/dashboard", label: "Dashboard", icon: HomeIcon },
    { href: "/dashboard/all-users", label: "All Users", icon: UsersIcon },
    {
      href: "/dashboard/all-blood-donation-request",
      label: "All Blood Donation Requests",
      icon: ClipboardListIcon,
    },
    { href: "/dashboard/profile", label: "Profile", icon: UserIcon },
    { href: "/dashboard/chat", label: "Chat Assistant", icon: MessageCircleIcon },
  ],
}

export function DashboardShell({
  user,
  children,
}: {
  user: SessionUser
  children: ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const items = NAV_BY_ROLE[user.role]

  async function handleSignOut() {
    await signOutUser()
    router.push("/")
    router.refresh()
  }

  const sidebar = (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center justify-between px-5 py-5">
        <Logo href="/" />
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        >
          <XIcon />
        </Button>
      </div>

      <div className="mx-4 mb-4 flex items-center gap-3 rounded-xl bg-blush p-3">
        <UserAvatar name={user.name} image={user.image} />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{user.name}</p>
          <p className="text-xs text-ink/70">{ROLE_LABELS[user.role]}</p>
        </div>
      </div>

      <nav aria-label="Dashboard" className="flex-1 space-y-1 px-3">
        {items.map((item) => {
          const active =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href)
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-crimson text-white"
                  : "text-ink/80 hover:bg-blush hover:text-crimson-dark"
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="space-y-1 border-t p-3">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink/80 hover:bg-blush"
        >
          <HomeIcon className="size-4" aria-hidden="true" />
          Back to website
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-crimson hover:bg-blush"
        >
          <LogOutIcon className="size-4" aria-hidden="true" />
          Logout
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-cream">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r lg:block">
        {sidebar}
      </aside>

      {/* Mobile / tablet drawer */}
      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/50"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative h-full w-72 max-w-[85%] shadow-xl">
            {sidebar}
          </aside>
        </div>
      ) : null}

      <Button
        variant="outline"
        size="icon"
        aria-label="Open menu"
        className="fixed top-3 left-3 z-30 bg-white lg:hidden"
        onClick={() => setOpen(true)}
      >
        <MenuIcon />
      </Button>

      <main className="px-4 pt-16 pb-10 sm:px-6 lg:ml-64 lg:px-8 lg:pt-8">
        {children}
      </main>
    </div>
  )
}
