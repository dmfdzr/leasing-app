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
  return (
    <form className="grid gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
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
      <Button type="submit">Tampilkan laporan</Button>
    </form>
  )
}
