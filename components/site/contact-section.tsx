"use client"

import { useState, type FormEvent } from "react"
import { PhoneIcon } from "lucide-react"

import { Reveal } from "@/components/site/motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function ContactSection() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    event.currentTarget.reset()
    setSent(true)
  }

  return (
    <section className="bg-blush py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        <Reveal>
          <h2 className="section-title">Contact us</h2>
          <p className="section-lead">
            Questions about donating or requesting blood? Send us a message or
            call our helpline.
          </p>
          <p className="mt-8 flex items-center gap-3 text-lg font-semibold">
            <span className="grid size-11 place-items-center rounded-full bg-crimson text-white">
              <PhoneIcon className="size-5" aria-hidden="true" />
            </span>
            +880 1700-000000
          </p>
        </Reveal>

        <Reveal delay={0.12}>
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border bg-white p-6"
        >
          <div className="space-y-2">
            <Label htmlFor="contact-name">Name</Label>
            <Input id="contact-name" name="name" required maxLength={80} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-email">Email</Label>
            <Input id="contact-email" name="email" type="email" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-message">Message</Label>
            <Textarea id="contact-message" name="message" required maxLength={1000} />
          </div>
          <Button type="submit" size="lg">
            Send message
          </Button>
          {sent ? (
            <p role="status" className="text-sm text-sage">
              Thanks! Your message has been sent.
            </p>
          ) : null}
        </form>
        </Reveal>
      </div>
    </section>
  )
}
