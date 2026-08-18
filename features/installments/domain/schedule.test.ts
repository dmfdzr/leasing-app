import { describe, expect, it } from "vitest"

import { addMonths, differenceInCalendarDays, todayIsoDate } from "./date"
import { generateInstallmentSchedule } from "./schedule"

describe("generateInstallmentSchedule", () => {
  it("membuat 18 baris dan merekonsiliasi angsuran terakhir", () => {
    const schedule = generateInstallmentSchedule({
      tenorMonths: 18,
      totalFinanced: 232_320_000,
      baseInstallmentAmount: 12_907_000,
      firstDueDate: "2024-01-25",
    })

    expect(schedule).toHaveLength(18)
    expect(schedule[0]).toEqual({
      installmentNo: 1,
      installmentAmount: 12_907_000,
      dueDate: "2024-01-25",
    })
    expect(schedule[17].installmentAmount).toBe(12_901_000)
    expect(schedule.reduce((sum, row) => sum + row.installmentAmount, 0)).toBe(
      232_320_000
    )
  })

  it("menjepit tanggal ke akhir bulan", () => {
    expect(addMonths("2024-01-31", 1)).toBe("2024-02-29")
    expect(addMonths("2023-01-31", 1)).toBe("2023-02-28")
  })

  it("menghitung selisih hari kalender tanpa timezone", () => {
    expect(differenceInCalendarDays("2024-08-14", "2024-06-25")).toBe(50)
    expect(differenceInCalendarDays("2024-08-14", "2024-07-25")).toBe(20)
  })

  it("menentukan tanggal operasional dalam timezone bisnis", () => {
    expect(todayIsoDate("Asia/Jakarta")).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})
