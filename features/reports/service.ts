import {
  calculateLateDays,
  calculatePenalty,
} from "@/features/installments/domain/penalty"
import type { LeasingRepository } from "@/repositories/types"
import type { DueReport, OverdueReport, ReportQuery } from "./types"

export async function getDueReport(
  query: ReportQuery,
  repository: LeasingRepository
): Promise<DueReport> {
  const rows = await repository.findDueInstallments({
    ...query,
    unpaidOnly: false,
  })
  return {
    rows,
    installmentCount: rows.length,
    totalScheduledAmount: rows.reduce(
      (total, row) => total + row.installmentAmount,
      0
    ),
  }
}

export async function getOverdueReport(
  query: ReportQuery,
  repository: LeasingRepository
): Promise<OverdueReport> {
  const qualified = await repository.findDueInstallments({
    ...query,
    unpaidOnly: true,
  })
  const rows = qualified
    .filter((row) => row.dueDate < query.asOfDate)
    .map((row) => {
      const lateDays = calculateLateDays(row.dueDate, query.asOfDate)
      return {
        ...row,
        lateDays,
        penalty: calculatePenalty(row.installmentAmount, lateDays),
      }
    })

  return {
    rows,
    totalPenalty: rows.reduce((total, row) => total + row.penalty, 0),
  }
}
