import { randomUUID } from "node:crypto"

import { calculateContract } from "@/features/installments/domain/calculator"
import { generateInstallmentSchedule } from "@/features/installments/domain/schedule"
import { ApplicationError } from "@/lib/errors"
import type { LeasingRepository } from "@/repositories/types"
import type {
  ContractAggregate,
  ContractSummary,
  CreateContractInput,
} from "./types"

export async function listContracts(
  repository: LeasingRepository
): Promise<ContractSummary[]> {
  return repository.listContracts()
}

export async function getContract(
  contractNo: string,
  repository: LeasingRepository
): Promise<ContractAggregate | null> {
  return repository.findContractByNo(contractNo.toUpperCase())
}

export async function createContract(
  input: CreateContractInput,
  repository: LeasingRepository
): Promise<ContractAggregate> {
  const existing = await repository.findContractByNo(input.contractNo)
  if (existing) {
    throw new ApplicationError(
      "CONTRACT_ALREADY_EXISTS",
      "Contract number already exists"
    )
  }

  const calculation = calculateContract(input)
  const lines = generateInstallmentSchedule({
    tenorMonths: calculation.tenorMonths,
    totalFinanced: calculation.totalFinanced,
    baseInstallmentAmount: calculation.baseInstallmentAmount,
    firstDueDate: input.firstDueDate,
  })
  const timestamp = new Date().toISOString()
  const contractId = randomUUID()
  const aggregate: ContractAggregate = {
    contract: {
      ...calculation,
      id: contractId,
      contractNo: input.contractNo,
      clientName: input.clientName,
      firstDueDate: input.firstDueDate,
      createdAt: timestamp,
      updatedAt: timestamp,
    },
    installments: lines.map((line) => ({
      ...line,
      id: randomUUID(),
      contractId,
      payment: null,
    })),
  }

  await repository.createContract(aggregate)
  return aggregate
}
