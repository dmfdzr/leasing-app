import { differenceInCalendarDays } from "./date"
import { roundDivide } from "./money"
import type { IsoDate } from "./types"

export function calculateLateDays(dueDate: IsoDate, asOfDate: IsoDate): number {
  return Math.max(0, differenceInCalendarDays(asOfDate, dueDate))
}

export function calculatePenalty(
  installmentAmount: number,
  lateDays: number
): number {
  if (!Number.isSafeInteger(installmentAmount) || installmentAmount <= 0) {
    throw new RangeError(
      "Nilai angsuran harus berupa Rupiah bulat yang positif."
    )
  }
  if (!Number.isInteger(lateDays) || lateDays < 0) {
    throw new RangeError("Hari keterlambatan tidak valid.")
  }

  return roundDivide(installmentAmount * lateDays, 1_000)
}
