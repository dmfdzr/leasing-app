import type {
  ContractAggregate,
  ContractSummary,
  Installment,
  Payment,
} from "@/features/contracts/types"
import type { IsoDate } from "@/features/installments/domain/types"
import type { QualifiedInstallment } from "@/features/reports/types"

export type DueInstallmentQuery = {
  contractNo: string
  asOfDate: IsoDate
  unpaidOnly: boolean
}

export interface LeasingRepository {
  listContracts(): Promise<ContractSummary[]>
  findContractByNo(contractNo: string): Promise<ContractAggregate | null>
  createContract(aggregate: ContractAggregate): Promise<void>
  findInstallmentById(installmentId: string): Promise<Installment | null>
  createPayment(payment: Payment): Promise<void>
  findDueInstallments(
    query: DueInstallmentQuery
  ): Promise<QualifiedInstallment[]>
}
