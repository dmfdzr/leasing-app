export type IsoDate = `${number}-${number}-${number}`

export type ContractCalculationInput = {
  otr: number
  dpPercentBps: number
  tenorMonths: number
}

export type ContractCalculation = ContractCalculationInput & {
  dpAmount: number
  annualInterestRateBps: number
  principalAmount: number
  totalInterest: number
  totalFinanced: number
  baseInstallmentAmount: number
}

export type InstallmentLine = {
  installmentNo: number
  installmentAmount: number
  dueDate: IsoDate
}

export type InstallmentStatus = "PAID" | "UPCOMING" | "DUE" | "OVERDUE"
