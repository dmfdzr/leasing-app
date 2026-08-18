import type {
  ContractCalculation,
  InstallmentLine,
  IsoDate,
} from "@/features/installments/domain/types"

export type Contract = ContractCalculation & {
  id: string
  contractNo: string
  clientName: string
  firstDueDate: IsoDate
  createdAt: string
  updatedAt: string
}

export type Payment = {
  id: string
  installmentId: string
  amount: number
  paidAt: IsoDate
  createdAt: string
}

export type Installment = InstallmentLine & {
  id: string
  contractId: string
  payment: Payment | null
}

export type ContractAggregate = {
  contract: Contract
  installments: Installment[]
}

export type ContractSummary = Pick<
  Contract,
  | "id"
  | "contractNo"
  | "clientName"
  | "otr"
  | "tenorMonths"
  | "baseInstallmentAmount"
  | "createdAt"
>

export type CreateContractInput = {
  contractNo: string
  clientName: string
  otr: number
  dpPercentBps: number
  tenorMonths: number
  firstDueDate: IsoDate
}
