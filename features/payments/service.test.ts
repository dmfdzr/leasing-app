import { describe, expect, it } from "vitest"

import { MemoryLeasingRepository } from "@/repositories/memory/repository"
import { createAssessmentSeed } from "@/repositories/memory/seed"
import { recordPayment } from "./service"

describe("payment service", () => {
  it("mencatat pembayaran penuh tepat satu kali", async () => {
    const repository = new MemoryLeasingRepository(createAssessmentSeed())
    const input = {
      installmentId: "installment-agr00001-6",
      amount: 12_907_000,
      paidAt: "2024-08-14" as const,
    }

    await expect(recordPayment(input, repository)).resolves.toMatchObject(input)
    await expect(recordPayment(input, repository)).rejects.toMatchObject({
      code: "INSTALLMENT_ALREADY_PAID",
    })
  })

  it("menolak pembayaran dengan nominal berbeda", async () => {
    const repository = new MemoryLeasingRepository(createAssessmentSeed())
    await expect(
      recordPayment(
        {
          installmentId: "installment-agr00001-6",
          amount: 1,
          paidAt: "2024-08-14",
        },
        repository
      )
    ).rejects.toMatchObject({ code: "PAYMENT_AMOUNT_INVALID" })
  })
})
