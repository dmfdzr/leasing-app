import { z } from "zod"

const dataSourceSchema = z.enum(["memory", "prisma"])

export type DataSource = z.infer<typeof dataSourceSchema>

export function getDataSource(): DataSource {
  const configured = process.env.DATA_SOURCE

  if (!configured) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("DATA_SOURCE wajib diatur ke prisma pada production.")
    }

    return "memory"
  }

  const parsed = dataSourceSchema.safeParse(configured)
  if (!parsed.success) {
    throw new Error("DATA_SOURCE harus bernilai memory atau prisma.")
  }

  if (process.env.NODE_ENV === "production" && parsed.data !== "prisma") {
    throw new Error("Production wajib menggunakan DATA_SOURCE=prisma.")
  }

  if (
    parsed.data === "prisma" &&
    (!process.env.DATABASE_URL || !process.env.DIRECT_URL)
  ) {
    throw new Error(
      "DATABASE_URL dan DIRECT_URL wajib tersedia pada mode prisma."
    )
  }

  return parsed.data
}
