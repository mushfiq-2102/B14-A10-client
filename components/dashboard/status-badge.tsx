import { Badge } from "@/components/ui/badge"
import { STATUS_LABELS, type DonationStatus } from "@/lib/donation-requests"

const STYLES: Record<DonationStatus, string> = {
  pending: "bg-amber-100 text-amber-900",
  inprogress: "bg-sky-100 text-sky-900",
  done: "bg-sage-soft text-sage",
  canceled: "bg-rose text-crimson-dark",
}

export function StatusBadge({ status }: { status: DonationStatus }) {
  return <Badge className={STYLES[status]}>{STATUS_LABELS[status]}</Badge>
}
