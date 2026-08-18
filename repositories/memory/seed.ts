import { calculateContract } from "@/features/installments/domain/calculator"
import { generateInstallmentSchedule } from "@/features/installments/domain/schedule"
import type { ContractAggregate, Payment } from "@/features/contracts/types"

export type MemorySeed = {
  aggregates: ContractAggregate[]
  payments: Payment[]
}

export function createAssessmentSeed(): MemorySeed {
  const calculation = calculateContract({
    otr: 240_000_000,
    dpPercentBps: 2_000,
    tenorMonths: 18,
  })
  const contractId = "contract-agr00001"
  const createdAt = "2024-01-02T08:00:00.000Z"
  const lines = generateInstallmentSchedule({
    tenorMonths: calculation.tenorMonths,
    totalFinanced: calculation.totalFinanced,
    baseInstallmentAmount: calculation.baseInstallmentAmount,
    firstDueDate: "2024-01-25",
  })
  const payments = lines.slice(0, 5).map<Payment>((line) => ({
    id: `payment-agr00001-${line.installmentNo}`,
    installmentId: `installment-agr00001-${line.installmentNo}`,
    amount: line.installmentAmount,
    paidAt: line.dueDate,
    createdAt,
  }))

  return {
    aggregates: [
      {
        contract: {
          ...calculation,
          id: contractId,
          contractNo: "AGR00001",
          clientName: "SUGUS",
          firstDueDate: "2024-01-25",
          createdAt,
          updatedAt: createdAt,
        },
        installments: lines.map((line) => ({
          ...line,
          id: `installment-agr00001-${line.installmentNo}`,
          contractId,
          payment:
            payments.find((payment) =>
              payment.installmentId.endsWith(`-${line.installmentNo}`)
            ) ?? null,
        })),
      },
    ],
    payments,
  }
}
