import { Badge } from "@/components/ui/badge"
import type { InstallmentStatus } from "@/features/installments/domain/types"
const status = {
  PAID: { label: "Lunas", variant: "success" },
  DUE: { label: "Jatuh tempo", variant: "warning" },
  OVERDUE: { label: "Terlambat", variant: "danger" },
  UPCOMING: { label: "Akan datang", variant: "info" },
} as const
export function InstallmentStatusBadge({
  value,
}: {
  value: InstallmentStatus
}) {
  const item = status[value]
  return <Badge variant={item.variant}>{item.label}</Badge>
}
