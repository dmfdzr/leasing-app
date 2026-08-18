import { z } from "zod"

import { parseIsoDate } from "@/features/installments/domain/date"
import type { ReportQuery } from "./types"

export const reportQuerySchema = z.object({
  contractNo: z.string().trim().min(1),
  asOfDate: z.string().refine(
    (value) => {
      try {
        parseIsoDate(value)
        return true
      } catch {
        return false
      }
    },
    { message: "Tanggal laporan tidak valid." }
  ),
})

export function parseReportQuery(input: unknown): ReportQuery {
  const parsed = reportQuerySchema.parse(input)
  return {
    contractNo: parsed.contractNo.toUpperCase(),
    asOfDate: parsed.asOfDate as ReportQuery["asOfDate"],
  }
}
