import type { IsoDate } from "./types"

const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/
const DAY_IN_MS = 86_400_000

type DateParts = { year: number; month: number; day: number }

function toIsoDate(year: number, month: number, day: number): IsoDate {
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}` as IsoDate
}

export function parseIsoDate(value: string): DateParts {
  const match = ISO_DATE_PATTERN.exec(value)
  if (!match)
    throw new RangeError("Tanggal harus menggunakan format YYYY-MM-DD.")

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const timestamp = Date.UTC(year, month - 1, day)
  const parsed = new Date(timestamp)

  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    throw new RangeError("Tanggal kalender tidak valid.")
  }

  return { year, month, day }
}

export function addMonths(date: IsoDate, months: number): IsoDate {
  if (!Number.isInteger(months))
    throw new RangeError("Penambahan bulan harus bilangan bulat.")

  const source = parseIsoDate(date)
  const targetIndex = source.year * 12 + source.month - 1 + months
  const targetYear = Math.floor(targetIndex / 12)
  const targetMonthIndex = ((targetIndex % 12) + 12) % 12
  const lastDay = new Date(
    Date.UTC(targetYear, targetMonthIndex + 1, 0)
  ).getUTCDate()

  return toIsoDate(
    targetYear,
    targetMonthIndex + 1,
    Math.min(source.day, lastDay)
  )
}

export function compareIsoDates(left: IsoDate, right: IsoDate): number {
  parseIsoDate(left)
  parseIsoDate(right)
  return left.localeCompare(right)
}

export function differenceInCalendarDays(
  later: IsoDate,
  earlier: IsoDate
): number {
  const left = parseIsoDate(later)
  const right = parseIsoDate(earlier)
  const leftMs = Date.UTC(left.year, left.month - 1, left.day)
  const rightMs = Date.UTC(right.year, right.month - 1, right.day)
  return (leftMs - rightMs) / DAY_IN_MS
}

export function todayIsoDate(
  timeZone = process.env.APP_TIME_ZONE ?? "Asia/Jakarta"
): IsoDate {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date())
  const values = Object.fromEntries(
    parts.map((part) => [part.type, part.value])
  )
  return toIsoDate(
    Number(values.year),
    Number(values.month),
    Number(values.day)
  )
}

export function formatIsoDate(value: string, locale: string): string {
  const parsed = parseIsoDate(value)
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day)))
}
