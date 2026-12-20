import { ChatPanel } from "@/components/dashboard/chat-panel"
import { PageHeader } from "@/components/dashboard/page-header"
import { requireRole } from "@/lib/session"

export default async function ChatPage() {
  await requireRole(["DONOR", "VOLUNTEER", "ADMIN"])

  return (
    <>
      <PageHeader
        title="Chat assistant"
        description="Ask about donor eligibility, preparation, the donation process, and aftercare. This is general information, not medical advice."
      />
      <ChatPanel />
    </>
  )
}
