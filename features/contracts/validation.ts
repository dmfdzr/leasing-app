import { z } from "zod"

import { parseIsoDate } from "@/features/installments/domain/date"
import type { CreateContractInput } from "./types"

export const createContractSchema = z.object({
  contractNo: z
    .string()
    .trim()
    .min(1, "Nomor kontrak wajib diisi.")
    .max(30, "Nomor kontrak maksimal 30 karakter.")
    .regex(/^[A-Za-z0-9-]+$/, "Gunakan huruf, angka, atau tanda hubung."),
  clientName: z.string().trim().min(1, "Nama klien wajib diisi.").max(100),
  otr: z.coerce
    .number()
    .int("OTR harus berupa Rupiah bulat.")
    .positive("OTR harus lebih besar dari nol."),
  dpPercent: z.coerce
    .number()
    .min(0, "DP minimal 0%.")
    .max(100, "DP maksimal 100%."),
  tenorMonths: z.coerce
    .number()
    .int("Tenor harus berupa bulan bulat.")
    .positive("Tenor minimal satu bulan."),
  firstDueDate: z.string().refine(
    (value) => {
      try {
        parseIsoDate(value)
        return true
      } catch {
        return false
      }
    },
    { message: "Tanggal jatuh tempo tidak valid." }
  ),
})

export function parseCreateContractInput(input: unknown): CreateContractInput {
  const parsed = createContractSchema.parse(input)
  return {
    contractNo: parsed.contractNo.toUpperCase(),
    clientName: parsed.clientName.toUpperCase(),
    otr: parsed.otr,
    dpPercentBps: Math.round(parsed.dpPercent * 100),
    tenorMonths: parsed.tenorMonths,
    firstDueDate: parsed.firstDueDate as CreateContractInput["firstDueDate"],
  }
}
