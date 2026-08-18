import { randomUUID } from "node:crypto"

import type { Payment } from "@/features/contracts/types"
import { ApplicationError } from "@/lib/errors"
import type { LeasingRepository } from "@/repositories/types"
import type { RecordPaymentInput } from "./types"

export async function recordPayment(
  input: RecordPaymentInput,
  repository: LeasingRepository
): Promise<Payment> {
  const installment = await repository.findInstallmentById(input.installmentId)
  if (!installment) {
    throw new ApplicationError("INSTALLMENT_NOT_FOUND", "Installment not found")
  }
  if (installment.payment) {
    throw new ApplicationError(
      "INSTALLMENT_ALREADY_PAID",
      "Installment already paid"
    )
  }
  if (input.amount !== installment.installmentAmount) {
    throw new ApplicationError(
      "PAYMENT_AMOUNT_INVALID",
      "Payment amount does not match"
    )
  }

  const payment: Payment = {
    id: randomUUID(),
    installmentId: installment.id,
    amount: input.amount,
    paidAt: input.paidAt,
    createdAt: new Date().toISOString(),
  }
  await repository.createPayment(payment)
  return payment
}
