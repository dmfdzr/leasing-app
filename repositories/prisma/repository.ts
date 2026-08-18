import type { ContractAggregate, Payment } from "@/features/contracts/types"
import { ApplicationError } from "@/lib/errors"
import { getPrismaClient } from "@/lib/prisma"
import type { LeasingRepository } from "@/repositories/types"
import {
  fromDateOnly,
  toDateOnly,
  toDomainAggregate,
  toDomainInstallment,
  toDomainPayment,
} from "./mappers"

function isUniqueConstraintError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "P2002"
  )
}

class PrismaLeasingRepository implements LeasingRepository {
  async listContracts() {
    const rows = await getPrismaClient().contract.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        contractNo: true,
        clientName: true,
        otr: true,
        tenorMonths: true,
        baseInstallmentAmount: true,
        createdAt: true,
      },
    })

    return rows.map((row) => ({
      ...row,
      otr: Number(row.otr.toString()),
      baseInstallmentAmount: Number(row.baseInstallmentAmount.toString()),
      createdAt: row.createdAt.toISOString(),
    }))
  }

  async findContractByNo(contractNo: string) {
    const contract = await getPrismaClient().contract.findUnique({
      where: { contractNo },
      include: {
        installments: {
          include: { payment: true },
          orderBy: { installmentNo: "asc" },
        },
      },
    })
    return contract ? toDomainAggregate(contract) : null
  }

  async createContract(aggregate: ContractAggregate): Promise<void> {
    const { contract, installments } = aggregate
    try {
      await getPrismaClient().$transaction(async (transaction) => {
        await transaction.contract.create({
          data: {
            id: contract.id,
            contractNo: contract.contractNo,
            clientName: contract.clientName,
            otr: contract.otr.toString(),
            dpPercent: (contract.dpPercentBps / 100).toFixed(2),
            dpAmount: contract.dpAmount.toString(),
            tenorMonths: contract.tenorMonths,
            annualInterestRate: (
              contract.annualInterestRateBps / 10_000
            ).toFixed(4),
            principalAmount: contract.principalAmount.toString(),
            totalInterest: contract.totalInterest.toString(),
            totalFinanced: contract.totalFinanced.toString(),
            baseInstallmentAmount: contract.baseInstallmentAmount.toString(),
            firstDueDate: fromDateOnly(contract.firstDueDate),
            createdAt: new Date(contract.createdAt),
            updatedAt: new Date(contract.updatedAt),
            installments: {
              create: installments.map((installment) => ({
                id: installment.id,
                installmentNo: installment.installmentNo,
                installmentAmount: installment.installmentAmount.toString(),
                dueDate: fromDateOnly(installment.dueDate),
                payment: installment.payment
                  ? {
                      create: {
                        id: installment.payment.id,
                        amount: installment.payment.amount.toString(),
                        paidAt: fromDateOnly(installment.payment.paidAt),
                        createdAt: new Date(installment.payment.createdAt),
                      },
                    }
                  : undefined,
              })),
            },
          },
        })
      })
    } catch (error) {
      if (isUniqueConstraintError(error)) {
        throw new ApplicationError(
          "CONTRACT_ALREADY_EXISTS",
          "Contract number already exists"
        )
      }
      throw error
    }
  }

  async findInstallmentById(installmentId: string) {
    const installment = await getPrismaClient().installmentSchedule.findUnique({
      where: { id: installmentId },
      include: { payment: true },
    })
    return installment ? toDomainInstallment(installment) : null
  }

  async createPayment(payment: Payment): Promise<void> {
    try {
      const created = await getPrismaClient().payment.create({
        data: {
          id: payment.id,
          installmentId: payment.installmentId,
          amount: payment.amount.toString(),
          paidAt: fromDateOnly(payment.paidAt),
          createdAt: new Date(payment.createdAt),
        },
      })
      toDomainPayment(created)
    } catch (error) {
      if (isUniqueConstraintError(error)) {
        throw new ApplicationError(
          "INSTALLMENT_ALREADY_PAID",
          "Installment already paid"
        )
      }
      throw error
    }
  }

  async findDueInstallments(
    query: Parameters<LeasingRepository["findDueInstallments"]>[0]
  ) {
    const rows = await getPrismaClient().installmentSchedule.findMany({
      where: {
        contract: { contractNo: query.contractNo },
        dueDate: { lte: fromDateOnly(query.asOfDate) },
        ...(query.unpaidOnly ? { payment: null } : {}),
      },
      select: {
        id: true,
        installmentNo: true,
        installmentAmount: true,
        dueDate: true,
        contract: { select: { contractNo: true, clientName: true } },
      },
      orderBy: { installmentNo: "asc" },
    })

    return rows.map((row) => ({
      contractNo: row.contract.contractNo,
      clientName: row.contract.clientName,
      installmentId: row.id,
      installmentNo: row.installmentNo,
      installmentAmount: Number(row.installmentAmount.toString()),
      dueDate: toDateOnly(row.dueDate),
    }))
  }
}

let repository: PrismaLeasingRepository | undefined

export function getPrismaRepository(): PrismaLeasingRepository {
  repository ??= new PrismaLeasingRepository()
  return repository
}
