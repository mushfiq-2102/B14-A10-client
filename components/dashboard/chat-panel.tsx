"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { DropletIcon, Loader2, Send, User } from "lucide-react"

import { apiFetch } from "@/lib/api-client"
import { cn } from "@/lib/utils"
import { ChatMarkdown } from "./chat-markdown"

type Message = {
  id: number
  role: "user" | "assistant"
  content: string
}

const WELCOME: Message = {
  id: 1,
  role: "assistant",
  content:
    "Hi! I can answer basic questions about blood donation: who can donate, how to prepare, what happens during a donation, and aftercare. For personal medical advice, please consult a healthcare professional.",
}

export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([WELCOME])
  const [input, setInput] = useState("")
  const [pending, setPending] = useState(false)
  const nextId = useRef(2)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [messages, pending])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const content = input.trim()

    if (!content || pending) {
      return
    }

    setMessages((current) => [
      ...current,
      { id: nextId.current++, role: "user", content },
    ])
    setInput("")
    setPending(true)

    try {
      const response = await apiFetch("/api/v1/chats/general", {
        method: "POST",
        body: JSON.stringify({ message: content }),
      })
      const body = await response.json().catch(() => null)
      const reply =
        response.ok && typeof body?.message === "string"
          ? body.message
          : response.status === 401
            ? "Your session has expired. Please sign in again."
            : typeof body?.error?.message === "string"
              ? body.error.message
              : "Sorry, I couldn't get a reply. Please try again."

      setMessages((current) => [
        ...current,
        { id: nextId.current++, role: "assistant", content: reply },
      ])
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: nextId.current++,
          role: "assistant",
          content: "Could not reach the server. Please try again.",
        },
      ])
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="flex h-[calc(100vh-14rem)] min-h-[26rem] flex-col rounded-2xl border bg-white">
      <div
        className="flex-1 space-y-4 overflow-y-auto p-4 md:p-5"
        aria-live="polite"
      >
        {messages.map((message) => {
          const isUser = message.role === "user"

          return (
            <div
              key={message.id}
              className={cn("flex gap-3", isUser && "flex-row-reverse")}
            >
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full",
                  isUser ? "bg-muted text-ink" : "bg-crimson text-white"
                )}
                aria-hidden="true"
              >
                {isUser ? (
                  <User className="size-4" />
                ) : (
                  <DropletIcon className="size-4" />
                )}
              </span>
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-6",
                  isUser
                    ? "whitespace-pre-wrap bg-crimson text-white"
                    : "bg-blush text-ink"
                )}
              >
                {isUser ? (
                  message.content
                ) : (
                  <ChatMarkdown content={message.content} />
                )}
              </div>
            </div>
          )
        })}
        {pending ? (
          <div className="flex gap-3">
            <span
              className="grid size-8 shrink-0 place-items-center rounded-full bg-crimson text-white"
              aria-hidden="true"
            >
              <DropletIcon className="size-4" />
            </span>
            <span
              role="status"
              className="flex items-center gap-1.5 rounded-2xl bg-blush px-3.5 py-3"
            >
              <span className="sr-only">Assistant is typing</span>
              {[0, 1, 2].map((index) => (
                <span
                  key={index}
                  aria-hidden="true"
                  style={{ animationDelay: `${index * 150}ms` }}
                  className="size-1.5 animate-bounce rounded-full bg-crimson/50"
                />
              ))}
            </span>
          </div>
        ) : null}
        <div ref={endRef} />
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 border-t p-3">
        <label htmlFor="chat-message" className="sr-only">
          Message
        </label>
        <input
          id="chat-message"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about eligibility, preparation, or aftercare..."
          autoComplete="off"
          disabled={pending}
          className="min-w-0 flex-1 rounded-full border border-input bg-white px-4 py-2.5 text-sm placeholder:text-ink/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={!input.trim() || pending}
          aria-label="Send message"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-crimson text-white transition-colors hover:bg-crimson-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
        </button>
      </form>
    </div>
  )
}
