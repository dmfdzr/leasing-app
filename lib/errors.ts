export type ApplicationErrorCode =
  | "CONTRACT_ALREADY_EXISTS"
  | "CONTRACT_NOT_FOUND"
  | "INSTALLMENT_NOT_FOUND"
  | "INSTALLMENT_ALREADY_PAID"
  | "PAYMENT_AMOUNT_INVALID"
  | "VALIDATION_ERROR"

export class ApplicationError extends Error {
  constructor(
    public readonly code: ApplicationErrorCode,
    message: string
  ) {
    super(message)
    this.name = "ApplicationError"
  }
}

const publicMessages: Record<ApplicationErrorCode, string> = {
  CONTRACT_ALREADY_EXISTS: "Nomor kontrak sudah digunakan.",
  CONTRACT_NOT_FOUND: "Kontrak tidak ditemukan.",
  INSTALLMENT_NOT_FOUND: "Angsuran tidak ditemukan.",
  INSTALLMENT_ALREADY_PAID: "Angsuran ini sudah dibayar.",
  PAYMENT_AMOUNT_INVALID:
    "Nominal pembayaran harus sama dengan nilai angsuran.",
  VALIDATION_ERROR: "Periksa kembali data yang Anda masukkan.",
}

export function getPublicErrorMessage(error: unknown): string {
  if (error instanceof ApplicationError) return publicMessages[error.code]
  return "Terjadi kendala saat memproses data. Silakan coba lagi."
}
