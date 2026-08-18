import { describe, expect, it } from "vitest"

import { MemoryLeasingRepository } from "@/repositories/memory/repository"
import { createAssessmentSeed } from "@/repositories/memory/seed"
import { createContract } from "./service"

describe("contract service", () => {
  it("menolak nomor kontrak duplikat", async () => {
    const repository = new MemoryLeasingRepository(createAssessmentSeed())
    await expect(
      createContract(
        {
          contractNo: "AGR00001",
          clientName: "SUGUS",
          otr: 240_000_000,
          dpPercentBps: 2_000,
          tenorMonths: 18,
          firstDueDate: "2024-01-25",
        },
        repository
      )
    ).rejects.toMatchObject({ code: "CONTRACT_ALREADY_EXISTS" })
  })

  it("menyimpan kontrak bersama seluruh jadwal", async () => {
    const repository = new MemoryLeasingRepository({
      aggregates: [],
      payments: [],
    })
    const created = await createContract(
      {
        contractNo: "AGR00002",
        clientName: "BUDI",
        otr: 120_000_000,
        dpPercentBps: 2_000,
        tenorMonths: 12,
        firstDueDate: "2026-09-01",
      },
      repository
    )

    expect(created.installments).toHaveLength(12)
    await expect(
      repository.findContractByNo("AGR00002")
    ).resolves.not.toBeNull()
  })
})
