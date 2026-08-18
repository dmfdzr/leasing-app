import { z } from "zod"

import { parseIsoDate } from "@/features/installments/domain/date"
import type { RecordPaymentInput } from "./types"

export const recordPaymentSchema = z.object({
  installmentId: z.string().min(1),
  amount: z.coerce.number().int().positive(),
  paidAt: z.string().refine(
    (value) => {
      try {
        parseIsoDate(value)
        return true
      } catch {
        return false
      }
    },
    { message: "Tanggal pembayaran tidak valid." }
  ),
})

export function parseRecordPaymentInput(input: unknown): RecordPaymentInput {
  const parsed = recordPaymentSchema.parse(input)
  return { ...parsed, paidAt: parsed.paidAt as RecordPaymentInput["paidAt"] }
}
