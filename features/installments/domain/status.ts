import { compareIsoDates } from "./date"
import type { InstallmentStatus, IsoDate } from "./types"

export function getInstallmentStatus(input: {
  dueDate: IsoDate
  asOfDate: IsoDate
  isPaid: boolean
}): InstallmentStatus {
  if (input.isPaid) return "PAID"

  const comparison = compareIsoDates(input.dueDate, input.asOfDate)
  if (comparison < 0) return "OVERDUE"
  if (comparison === 0) return "DUE"
  return "UPCOMING"
}
