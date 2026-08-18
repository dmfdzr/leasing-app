import Link from "next/link"
import { Plus } from "lucide-react"
import { ContractEmptyState } from "@/components/contracts/contract-empty-state"
import { ContractTable } from "@/components/contracts/contract-table"
import { PageHeader } from "@/components/page-header"
import { buttonVariants } from "@/components/ui/button"
import { listContracts } from "@/features/contracts/service"
import { getRepository } from "@/repositories"

export const dynamic = "force-dynamic"
export const metadata = { title: "Kontrak" }

export default async function ContractsPage() {
  const contracts = await listContracts(await getRepository())
  return (
    <>
      <PageHeader
        title="Buku kontrak"
        description="Kelola pembiayaan kendaraan dan telusuri setiap nilai hingga jadwal angsurannya."
        action={
          <Link href="/contracts/new" className={buttonVariants()}>
            <Plus aria-hidden="true" /> Buat kontrak
          </Link>
        }
      />
      {contracts.length ? (
        <ContractTable contracts={contracts} />
      ) : (
        <ContractEmptyState />
      )}
    </>
  )
}
