import { describe, expect, it } from "vitest"

import { calculateContract, getAnnualInterestRateBps } from "./calculator"

describe("getAnnualInterestRateBps", () => {
  it.each([
    [12, 1_200],
    [13, 1_400],
    [24, 1_400],
    [25, 1_650],
  ])("memetakan tenor %i bulan ke %i bps", (tenor, expectedRate) => {
    expect(getAnnualInterestRateBps(tenor)).toBe(expectedRate)
  })
})

describe("calculateContract", () => {
  it("menghasilkan snapshot pembiayaan SUGUS secara tepat", () => {
    expect(
      calculateContract({
        otr: 240_000_000,
        dpPercentBps: 2_000,
        tenorMonths: 18,
      })
    ).toEqual({
      otr: 240_000_000,
      dpPercentBps: 2_000,
      tenorMonths: 18,
      dpAmount: 48_000_000,
      annualInterestRateBps: 1_400,
      principalAmount: 192_000_000,
      totalInterest: 40_320_000,
      totalFinanced: 232_320_000,
      baseInstallmentAmount: 12_907_000,
    })
  })
})
