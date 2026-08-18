import { ContractForm } from "@/components/contracts/contract-form"
import { PageHeader } from "@/components/page-header"
export const metadata = { title: "Buat kontrak" }
export default function NewContractPage() {
  return (
    <>
      <PageHeader
        title="Buat kontrak"
        description="Satu input menghasilkan snapshot pembiayaan dan seluruh jadwal secara atomik."
      />
      <ContractForm />
    </>
  )
}
