export function assertSafeInteger(value: number, label: string): void {
  if (!Number.isSafeInteger(value)) {
    throw new RangeError(`${label} harus berupa bilangan bulat yang aman.`)
  }
}

export function roundDivide(numerator: number, denominator: number): number {
  assertSafeInteger(numerator, "Pembilang")
  assertSafeInteger(denominator, "Penyebut")

  if (denominator <= 0) {
    throw new RangeError("Penyebut harus lebih besar dari nol.")
  }

  return Math.floor((numerator + Math.floor(denominator / 2)) / denominator)
}

export function roundToUnit(value: number, unit: number): number {
  assertSafeInteger(value, "Nilai")
  assertSafeInteger(unit, "Unit pembulatan")
  return roundDivide(value, unit) * unit
}
