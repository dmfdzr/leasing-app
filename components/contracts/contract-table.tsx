import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { ContractSummary } from "@/features/contracts/types"
import { formatDate, formatRupiah } from "@/lib/format"
import { buttonVariants } from "@/components/ui/button"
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
          {contracts.map((contract) => (
            <TableRow key={contract.id}>
              <TableCell className="data-value font-semibold text-primary">
                {contract.contractNo}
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
                  href={`/contracts/${encodeURIComponent(contract.contractNo)}`}
                  className={buttonVariants({ variant: "ghost", size: "sm" })}
                >
                  Lihat <ArrowUpRight aria-hidden="true" />
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
