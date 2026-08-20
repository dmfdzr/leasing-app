import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { ContractSummary } from "@/features/contracts/types"
import { formatDate, formatRupiah } from "@/lib/format"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function ContractTable({ contracts }: { contracts: ContractSummary[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>No. kontrak</TableHead>
            <TableHead>Klien</TableHead>
            <TableHead className="text-right">OTR</TableHead>
            <TableHead className="text-right">Tenor</TableHead>
            <TableHead className="text-right">Angsuran dasar</TableHead>
            <TableHead>Dibuat</TableHead>
            <TableHead>
              <span className="sr-only">Aksi</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {contracts.map((contract) => {
            const href = `/contracts/${encodeURIComponent(contract.contractNo)}`
            return (
              // #3 FIX: seluruh row kini navigable; overlay link menutup area klik
              <TableRow
                key={contract.id}
                className="group cursor-pointer hover:bg-accent/50"
              >
                <TableCell className="data-value font-semibold text-primary">
                  {/* Overlay link covers the entire row */}
                  <span className="relative">
                    <Link
                      href={href}
                      className="before:absolute before:-inset-x-4 before:-inset-y-3 before:content-[''] focus-visible:outline-none"
                      tabIndex={-1}
                      aria-hidden="true"
                    />
                    {contract.contractNo}
                  </span>
                </TableCell>
                <TableCell className="font-medium">
                  {contract.clientName}
                </TableCell>
                <TableCell className="data-value text-right">
                  {formatRupiah(contract.otr)}
                </TableCell>
                <TableCell className="data-value text-right">
                  {contract.tenorMonths} bln
                </TableCell>
                <TableCell className="data-value text-right font-semibold">
                  {formatRupiah(contract.baseInstallmentAmount)}
                </TableCell>
                <TableCell>
                  {formatDate(contract.createdAt.slice(0, 10))}
                </TableCell>
                <TableCell className="text-right">
                  <Link
                    href={href}
                    className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/30 group-hover:text-foreground"
                  >
                    Lihat <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
