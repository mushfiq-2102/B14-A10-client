import { Fraunces, Nunito_Sans } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"

const nunito = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
})

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
})

export const metadata = {
  title: "LifeDrop — Blood donation, connected",
  description:
    "Find blood donors, request blood, and respond to donation requests across Bangladesh.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn("antialiased", nunito.variable, fraunces.variable, "font-sans")}
    >
      <body>{children}</body>
    </html>
  )
}
