import { describe, expect, it } from "vitest"

import { MemoryLeasingRepository } from "@/repositories/memory/repository"
import { createAssessmentSeed } from "@/repositories/memory/seed"
import { getDueReport, getOverdueReport } from "./service"

describe("assessment reports", () => {
  it("menghasilkan total angsuran terjadwal yang jatuh tempo", async () => {
    const repository = new MemoryLeasingRepository(createAssessmentSeed())
    const report = await getDueReport(
      { contractNo: "AGR00001", asOfDate: "2024-08-14" },
      repository
    )

    expect(report.installmentCount).toBe(7)
    expect(report.totalScheduledAmount).toBe(90_349_000)
  })

  it("menghasilkan dua keterlambatan dan total denda assessment", async () => {
    const repository = new MemoryLeasingRepository(createAssessmentSeed())
    const report = await getOverdueReport(
      { contractNo: "AGR00001", asOfDate: "2024-08-14" },
      repository
    )

    expect(
      report.rows.map(({ installmentNo, lateDays, penalty }) => ({
        installmentNo,
        lateDays,
        penalty,
      }))
    ).toEqual([
      { installmentNo: 6, lateDays: 50, penalty: 645_350 },
      { installmentNo: 7, lateDays: 20, penalty: 258_140 },
    ])
    expect(report.totalPenalty).toBe(903_490)
  })
})
