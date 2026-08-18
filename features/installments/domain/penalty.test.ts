import { describe, expect, it } from "vitest"

import { calculateLateDays, calculatePenalty } from "./penalty"
import { getInstallmentStatus } from "./status"

describe("status dan denda", () => {
  it("menurunkan seluruh status dari tanggal dan pembayaran", () => {
    expect(
      getInstallmentStatus({
        dueDate: "2024-06-25",
        asOfDate: "2024-08-14",
        isPaid: true,
      })
    ).toBe("PAID")
    expect(
      getInstallmentStatus({
        dueDate: "2024-08-25",
        asOfDate: "2024-08-14",
        isPaid: false,
      })
    ).toBe("UPCOMING")
    expect(
      getInstallmentStatus({
        dueDate: "2024-08-14",
        asOfDate: "2024-08-14",
        isPaid: false,
      })
    ).toBe("DUE")
    expect(
      getInstallmentStatus({
        dueDate: "2024-07-25",
        asOfDate: "2024-08-14",
        isPaid: false,
      })
    ).toBe("OVERDUE")
  })

  it("mereproduksi denda assessment", () => {
    const juneDays = calculateLateDays("2024-06-25", "2024-08-14")
    const julyDays = calculateLateDays("2024-07-25", "2024-08-14")

    expect(juneDays).toBe(50)
    expect(julyDays).toBe(20)
    expect(calculatePenalty(12_907_000, juneDays)).toBe(645_350)
    expect(calculatePenalty(12_907_000, julyDays)).toBe(258_140)
  })
})
