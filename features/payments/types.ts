import type { IsoDate } from "@/features/installments/domain/types"

export type RecordPaymentInput = {
  installmentId: string
  amount: number
  paidAt: IsoDate
}
