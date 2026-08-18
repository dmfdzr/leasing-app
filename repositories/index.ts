import { getDataSource } from "@/lib/env"
import type { LeasingRepository } from "./types"

export async function getRepository(): Promise<LeasingRepository> {
  if (getDataSource() === "memory") {
    const { getMemoryRepository } = await import("./memory/store")
    return getMemoryRepository()
  }

  const { getPrismaRepository } = await import("./prisma/repository")
  return getPrismaRepository()
}
