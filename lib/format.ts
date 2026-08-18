import { formatIsoDate } from "@/features/installments/domain/date"

const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
})

const integerFormatter = new Intl.NumberFormat("id-ID")

export function formatRupiah(value: number): string {
  return rupiahFormatter.format(value)
}

export function formatInteger(value: number): string {
  return integerFormatter.format(value)
}

export function formatDate(value: string): string {
  return formatIsoDate(value, "id-ID")
}
