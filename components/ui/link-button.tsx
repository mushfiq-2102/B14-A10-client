import Link from "next/link"
import type { ComponentProps } from "react"
import type { VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { buttonVariants } from "@/components/ui/button"

type LinkButtonProps = ComponentProps<typeof Link> &
  VariantProps<typeof buttonVariants>

/** A Next.js link styled exactly like a Button, so every CTA looks the same. */
function LinkButton({ className, variant, size, ...props }: LinkButtonProps) {
  return (
    <Link
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { LinkButton }
