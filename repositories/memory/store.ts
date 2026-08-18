import { createAssessmentSeed } from "./seed"
import { MemoryLeasingRepository } from "./repository"

const globalStore = globalThis as unknown as {
  imsFinanceMemoryRepository?: MemoryLeasingRepository
}

export function getMemoryRepository(): MemoryLeasingRepository {
  globalStore.imsFinanceMemoryRepository ??= new MemoryLeasingRepository(
    createAssessmentSeed()
  )
  return globalStore.imsFinanceMemoryRepository
}

export function resetMemoryRepository(): MemoryLeasingRepository {
  globalStore.imsFinanceMemoryRepository = new MemoryLeasingRepository(
    createAssessmentSeed()
  )
  return globalStore.imsFinanceMemoryRepository
}
