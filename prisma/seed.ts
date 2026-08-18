import { getPrismaClient } from "../lib/prisma"
import { getPrismaRepository } from "../repositories/prisma/repository"
import { createAssessmentSeed } from "../repositories/memory/seed"

async function main() {
  const repository = getPrismaRepository()
  const seed = createAssessmentSeed()

  for (const aggregate of seed.aggregates) {
    const existing = await repository.findContractByNo(
      aggregate.contract.contractNo
    )
    if (!existing) await repository.createContract(aggregate)
  }
}

main()
  .then(async () => getPrismaClient().$disconnect())
  .catch(async (error: unknown) => {
    console.error(error)
    await getPrismaClient().$disconnect()
    process.exitCode = 1
  })
