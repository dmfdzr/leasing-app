import { addMonths } from "./date"
import type { InstallmentLine, IsoDate } from "./types"

type GenerateScheduleInput = {
  tenorMonths: number
  totalFinanced: number
  baseInstallmentAmount: number
  firstDueDate: IsoDate
}

export function generateInstallmentSchedule(
  input: GenerateScheduleInput
): InstallmentLine[] {
  if (!Number.isInteger(input.tenorMonths) || input.tenorMonths <= 0) {
    throw new RangeError("Tenor harus lebih besar dari nol.")
  }

  const regularTotal = input.baseInstallmentAmount * (input.tenorMonths - 1)
  const finalAmount = input.totalFinanced - regularTotal
  if (finalAmount <= 0) {
    throw new RangeError(
      "Pembulatan angsuran menghasilkan rekonsiliasi akhir yang tidak valid."
    )
  }

  return Array.from({ length: input.tenorMonths }, (_, index) => ({
    installmentNo: index + 1,
    installmentAmount:
      index === input.tenorMonths - 1
        ? finalAmount
        : input.baseInstallmentAmount,
    dueDate: addMonths(input.firstDueDate, index),
  }))
}
