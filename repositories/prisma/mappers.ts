import type {
  Contract,
  ContractAggregate,
  Installment,
  Payment,
} from "@/features/contracts/types"
import type { IsoDate } from "@/features/installments/domain/types"

type DecimalLike = { toString(): string }

type DbPayment = {
  id: string
  installmentId: string
  amount: DecimalLike
  paidAt: Date
  createdAt: Date
}

type DbInstallment = {
  id: string
  contractId: string
  installmentNo: number
  installmentAmount: DecimalLike
  dueDate: Date
  payment: DbPayment | null
}

type DbContract = {
  id: string
  contractNo: string
  clientName: string
  otr: DecimalLike
  dpPercent: DecimalLike
  dpAmount: DecimalLike
  tenorMonths: number
  annualInterestRate: DecimalLike
  principalAmount: DecimalLike
  totalInterest: DecimalLike
  totalFinanced: DecimalLike
  baseInstallmentAmount: DecimalLike
  firstDueDate: Date
  createdAt: Date
  updatedAt: Date
  installments: DbInstallment[]
}

function decimalToInteger(value: DecimalLike): number {
  const parsed = Number(value.toString())
  if (!Number.isSafeInteger(parsed)) {
    throw new RangeError(
      "Nilai database tidak dapat dipetakan ke Rupiah bulat dengan aman."
    )
  }
  return parsed
}

export function fromDateOnly(value: IsoDate): Date {
  return new Date(`${value}T00:00:00.000Z`)
}

export function toDateOnly(value: Date): IsoDate {
  return value.toISOString().slice(0, 10) as IsoDate
}

export function toDomainPayment(payment: DbPayment): Payment {
  return {
    id: payment.id,
    installmentId: payment.installmentId,
    amount: decimalToInteger(payment.amount),
    paidAt: toDateOnly(payment.paidAt),
    createdAt: payment.createdAt.toISOString(),
  }
}

export function toDomainInstallment(installment: DbInstallment): Installment {
  return {
    id: installment.id,
    contractId: installment.contractId,
    installmentNo: installment.installmentNo,
    installmentAmount: decimalToInteger(installment.installmentAmount),
    dueDate: toDateOnly(installment.dueDate),
    payment: installment.payment ? toDomainPayment(installment.payment) : null,
  }
}

export function toDomainContract(contract: DbContract): Contract {
  return {
    id: contract.id,
    contractNo: contract.contractNo,
    clientName: contract.clientName,
    otr: decimalToInteger(contract.otr),
    dpPercentBps: Math.round(Number(contract.dpPercent.toString()) * 100),
    dpAmount: decimalToInteger(contract.dpAmount),
    tenorMonths: contract.tenorMonths,
    annualInterestRateBps: Math.round(
      Number(contract.annualInterestRate.toString()) * 10_000
    ),
    principalAmount: decimalToInteger(contract.principalAmount),
    totalInterest: decimalToInteger(contract.totalInterest),
    totalFinanced: decimalToInteger(contract.totalFinanced),
    baseInstallmentAmount: decimalToInteger(contract.baseInstallmentAmount),
    firstDueDate: toDateOnly(contract.firstDueDate),
    createdAt: contract.createdAt.toISOString(),
    updatedAt: contract.updatedAt.toISOString(),
  }
}

export function toDomainAggregate(contract: DbContract): ContractAggregate {
  return {
    contract: toDomainContract(contract),
    installments: contract.installments.map(toDomainInstallment),
  }
}
