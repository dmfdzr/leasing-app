import { assertSafeInteger, roundDivide, roundToUnit } from "./money"
import type { ContractCalculation, ContractCalculationInput } from "./types"

const PERCENT_DENOMINATOR_BPS = 10_000
const MONTHS_PER_YEAR = 12

export function getAnnualInterestRateBps(tenorMonths: number): number {
  if (!Number.isInteger(tenorMonths) || tenorMonths <= 0) {
    throw new RangeError(
      "Tenor harus berupa bulan bulat yang lebih besar dari nol."
    )
  }

  if (tenorMonths <= 12) return 1_200
  if (tenorMonths <= 24) return 1_400
  return 1_650
}

export function calculateContract(
  input: ContractCalculationInput
): ContractCalculation {
  assertSafeInteger(input.otr, "OTR")
  assertSafeInteger(input.dpPercentBps, "DP")

  if (input.otr <= 0) throw new RangeError("OTR harus lebih besar dari nol.")
  if (input.dpPercentBps < 0 || input.dpPercentBps > PERCENT_DENOMINATOR_BPS) {
    throw new RangeError("DP harus berada di antara 0 dan 100 persen.")
  }

  const annualInterestRateBps = getAnnualInterestRateBps(input.tenorMonths)
  const dpAmount = roundDivide(
    input.otr * input.dpPercentBps,
    PERCENT_DENOMINATOR_BPS
  )
  const principalAmount = input.otr - dpAmount
  const totalInterest = roundDivide(
    principalAmount * annualInterestRateBps * input.tenorMonths,
    PERCENT_DENOMINATOR_BPS * MONTHS_PER_YEAR
  )
  const totalFinanced = principalAmount + totalInterest
  const baseInstallmentAmount = roundToUnit(
    roundDivide(totalFinanced, input.tenorMonths),
    1_000
  )

  return {
    ...input,
    annualInterestRateBps,
    dpAmount,
    principalAmount,
    totalInterest,
    totalFinanced,
    baseInstallmentAmount,
  }
}
