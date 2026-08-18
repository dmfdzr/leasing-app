import type { OverdueReport as OverdueReportData } from "@/features/reports/types"
import { formatDate, formatRupiah } from "@/lib/format"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function OverdueReport({ report }: { report: OverdueReportData }) {
  return (
    <section className="mt-5 overflow-hidden rounded-2xl border bg-card">
      <div className="grid gap-5 border-b p-5 sm:grid-cols-[1fr_auto] sm:items-end md:p-6">
        <div>
          <h2 className="text-lg font-semibold">Keterlambatan dan denda</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Hanya angsuran yang belum dibayar sebelum tanggal acuan.
          </p>
        </div>
        <div className="sm:text-right">
          <p className="text-xs font-semibold tracking-[0.05em] text-muted-foreground uppercase">
            Total denda
          </p>
          <p className="data-value mt-1 text-2xl font-bold text-destructive">
            {formatRupiah(report.totalPenalty)}
          </p>
        </div>
      </div>
      {report.rows.length ? (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Kontrak</TableHead>
                <TableHead className="text-right">Angsuran</TableHead>
                <TableHead>Jatuh tempo</TableHead>
                <TableHead className="text-right">Hari terlambat</TableHead>
                <TableHead className="text-right">Denda</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {report.rows.map((row) => (
                <TableRow key={row.installmentId}>
                  <TableCell>
                    <span className="data-value font-semibold text-primary">
                      {row.contractNo}
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {row.clientName}
                    </span>
                  </TableCell>
                  <TableCell className="data-value text-right">
                    #{row.installmentNo}
                  </TableCell>
                  <TableCell>{formatDate(row.dueDate)}</TableCell>
                  <TableCell className="data-value text-right font-semibold">
                    {row.lateDays} hari
                  </TableCell>
                  <TableCell className="data-value text-right font-semibold text-destructive">
                    {formatRupiah(row.penalty)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="px-6 py-14 text-center text-sm text-muted-foreground">
          Tidak ada angsuran terlambat. Seluruh kewajiban sebelum tanggal acuan
          sudah dibayar.
        </div>
      )}
    </section>
  )
}
