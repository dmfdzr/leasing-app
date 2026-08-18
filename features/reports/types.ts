import type { IsoDate } from "@/features/installments/domain/types"

export type ReportQuery = {
  contractNo: string
  asOfDate: IsoDate
}

export type QualifiedInstallment = {
  contractNo: string
  clientName: string
  installmentId: string
  installmentNo: number
  installmentAmount: number
  dueDate: IsoDate
}

export type DueReport = {
  rows: QualifiedInstallment[]
  installmentCount: number
  totalScheduledAmount: number
}

export type OverdueReportRow = QualifiedInstallment & {
  lateDays: number
  penalty: number
}

export type OverdueReport = {
  rows: OverdueReportRow[]
  totalPenalty: number
}
