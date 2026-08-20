"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { LoaderCircle } from "lucide-react"
import type { ContractSummary } from "@/features/contracts/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ReportFilter({
  contracts,
  contractNo,
  asOfDate,
  view,
}: {
  contracts: ContractSummary[]
  contractNo: string
  asOfDate: string
  view: string
}) {
  // #4 FIX: useTransition gives a pending flag while Next.js navigates
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const params = new URLSearchParams({
      view: data.get("view") as string,
      contractNo: data.get("contractNo") as string,
      asOfDate: data.get("asOfDate") as string,
    })
    startTransition(() => {
      router.push(`/reports?${params.toString()}`)
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
    >
      <input type="hidden" name="view" value={view} />
      <div className="space-y-2">
        <Label htmlFor="contractNo">Kontrak</Label>
        <select
          id="contractNo"
          name="contractNo"
          defaultValue={contractNo}
          className="h-10 w-full rounded-lg border bg-background px-3 text-sm font-medium outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"
        >
          {contracts.map((contract) => (
            <option key={contract.id} value={contract.contractNo}>
              {contract.contractNo} · {contract.clientName}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="asOfDate">Tanggal acuan</Label>
        <Input
          id="asOfDate"
          name="asOfDate"
          type="date"
          defaultValue={asOfDate}
          required
        />
      </div>
      <Button type="submit" disabled={isPending}>
        {isPending ? (
          <LoaderCircle className="animate-spin" aria-hidden="true" />
        ) : null}
        {isPending ? "Memuat..." : "Tampilkan laporan"}
      </Button>
    </form>
  )
}
