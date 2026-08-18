import { PrismaPg } from "@prisma/adapter-pg"

import { PrismaClient } from "@/generated/prisma/client"

const globalForPrisma = globalThis as unknown as {
  imsFinancePrisma?: PrismaClient
}

export function getPrismaClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL wajib tersedia untuk menjalankan adapter Prisma."
    )
  }

  globalForPrisma.imsFinancePrisma ??= new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
  })

  return globalForPrisma.imsFinancePrisma
}
