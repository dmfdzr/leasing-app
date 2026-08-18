import type { DueReport as DueReportData } from "@/features/reports/types"
import { formatDate, formatRupiah } from "@/lib/format"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function DueReport({ report }: { report: DueReportData }) {
  return (
    <section className="mt-5 overflow-hidden rounded-2xl border bg-card">
      <div className="grid gap-5 border-b p-5 sm:grid-cols-[1fr_auto] sm:items-end md:p-6">
        <div>
          <h2 className="text-lg font-semibold">
            Angsuran terjadwal yang jatuh tempo
          </h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Mencakup jadwal lunas dan belum dibayar hingga tanggal acuan.
          </p>
        </div>
        <div className="sm:text-right">
          <p className="text-xs font-semibold tracking-[0.05em] text-muted-foreground uppercase">
            {report.installmentCount} angsuran
          </p>
          <p className="data-value mt-1 text-2xl font-bold text-primary">
            {formatRupiah(report.totalScheduledAmount)}
          </p>
        </div>
      </div>
      {report.rows.length ? (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-20 text-right">No.</TableHead>
                <TableHead>Jatuh tempo</TableHead>
                <TableHead className="text-right">Nominal terjadwal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {report.rows.map((row) => (
                <TableRow key={row.installmentId}>
                  <TableCell className="data-value text-right">
                    {String(row.installmentNo).padStart(2, "0")}
                  </TableCell>
                  <TableCell>{formatDate(row.dueDate)}</TableCell>
                  <TableCell className="data-value text-right font-semibold">
                    {formatRupiah(row.installmentAmount)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <ReportEmptyState message="Belum ada jadwal yang jatuh tempo pada tanggal tersebut." />
      )}
    </section>
  )
}

function ReportEmptyState({ message }: { message: string }) {
  return (
    <div className="px-6 py-14 text-center text-sm text-muted-foreground">
      {message} Pilih tanggal lain untuk memperluas rentang laporan.
    </div>
  )
}
