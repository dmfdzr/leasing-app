import { ApplicationError } from "@/lib/errors"
import type {
  ContractAggregate,
  Installment,
  Payment,
} from "@/features/contracts/types"
import type { LeasingRepository } from "@/repositories/types"
import type { MemorySeed } from "./seed"

function clone<T>(value: T): T {
  return structuredClone(value)
}

export class MemoryLeasingRepository implements LeasingRepository {
  private readonly aggregates = new Map<string, ContractAggregate>()

  constructor(seed: MemorySeed) {
    for (const aggregate of seed.aggregates) {
      this.aggregates.set(aggregate.contract.contractNo, clone(aggregate))
    }
  }

  async listContracts() {
    return [...this.aggregates.values()]
      .map(({ contract }) => ({
        id: contract.id,
        contractNo: contract.contractNo,
        clientName: contract.clientName,
        otr: contract.otr,
        tenorMonths: contract.tenorMonths,
        baseInstallmentAmount: contract.baseInstallmentAmount,
        createdAt: contract.createdAt,
      }))
      .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
  }

  async findContractByNo(contractNo: string) {
    const aggregate = this.aggregates.get(contractNo)
    return aggregate ? clone(aggregate) : null
  }

  async createContract(aggregate: ContractAggregate) {
    if (this.aggregates.has(aggregate.contract.contractNo)) {
      throw new ApplicationError(
        "CONTRACT_ALREADY_EXISTS",
        "Contract number already exists"
      )
    }

    this.aggregates.set(aggregate.contract.contractNo, clone(aggregate))
  }

  async findInstallmentById(
    installmentId: string
  ): Promise<Installment | null> {
    for (const aggregate of this.aggregates.values()) {
      const installment = aggregate.installments.find(
        (row) => row.id === installmentId
      )
      if (installment) return clone(installment)
    }
    return null
  }

  async createPayment(payment: Payment): Promise<void> {
    for (const [contractNo, aggregate] of this.aggregates) {
      const index = aggregate.installments.findIndex(
        (row) => row.id === payment.installmentId
      )
      if (index < 0) continue
      if (aggregate.installments[index].payment) {
        throw new ApplicationError(
          "INSTALLMENT_ALREADY_PAID",
          "Installment already paid"
        )
      }

      const next = clone(aggregate)
      next.installments[index].payment = clone(payment)
      next.contract.updatedAt = new Date().toISOString()
      this.aggregates.set(contractNo, next)
      return
    }

    throw new ApplicationError("INSTALLMENT_NOT_FOUND", "Installment not found")
  }

  async findDueInstallments(
    query: Parameters<LeasingRepository["findDueInstallments"]>[0]
  ) {
    const aggregate = this.aggregates.get(query.contractNo)
    if (!aggregate) return []

    return aggregate.installments
      .filter((row) => row.dueDate <= query.asOfDate)
      .filter((row) => !query.unpaidOnly || row.payment === null)
      .map((row) => ({
        contractNo: aggregate.contract.contractNo,
        clientName: aggregate.contract.clientName,
        installmentId: row.id,
        installmentNo: row.installmentNo,
        installmentAmount: row.installmentAmount,
        dueDate: row.dueDate,
      }))
  }
}
