import Link from "next/link"
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react"

import { Logo } from "@/components/site/logo"

function XLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817-5.97 6.817H1.675l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function FacebookLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.8c-.3 0-1.3-.2-2.5-.2-2.6 0-4.2 1.5-4.2 4.3v2.6H7.4v3.3h2.8V22z" />
    </svg>
  )
}

function InstagramLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

const SOCIALS = [
  { label: "X", href: "https://x.com", icon: <XLogo /> },
  { label: "Facebook", href: "https://facebook.com", icon: <FacebookLogo /> },
  { label: "Instagram", href: "https://instagram.com", icon: <InstagramLogo /> },
]

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <Logo className="text-white" />
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
            Connecting blood donors with people in need across Bangladesh, one
            drop at a time.
          </p>
          <div className="mt-5 flex gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="grid size-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-crimson"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold">Useful links</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <Link className="hover:text-white" href="/donation-requests">
                Donation requests
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" href="/search">
                Search donors
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" href="/funding">
                Funding
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" href="/sign-up">
                Join as a donor
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-2">
              <PhoneIcon className="size-4" aria-hidden="true" /> +880 1700-000000
            </li>
            <li className="flex items-center gap-2">
              <MailIcon className="size-4" aria-hidden="true" /> help@lifedrop.example
            </li>
            <li className="flex items-center gap-2">
              <MapPinIcon className="size-4" aria-hidden="true" /> Dhaka, Bangladesh
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">
        © 2026 LifeDrop. All rights reserved.
      </div>
    </footer>
  )
}
