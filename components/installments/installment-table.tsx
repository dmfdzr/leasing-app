import type { Installment } from "@/features/contracts/types"
import type { IsoDate } from "@/features/installments/domain/types"
import { getInstallmentStatus } from "@/features/installments/domain/status"
import { formatDate, formatRupiah } from "@/lib/format"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { InstallmentStatusBadge } from "./installment-status-badge"
import { PaymentDialog } from "./payment-dialog"

export function InstallmentTable({
  contractNo,
  installments,
  asOfDate,
}: {
  contractNo: string
  installments: Installment[]
  asOfDate: IsoDate
}) {
  return (
    <section
      aria-labelledby="schedule-heading"
      className="overflow-hidden rounded-2xl border bg-card"
    >
      <div className="flex flex-col justify-between gap-2 border-b px-5 py-5 sm:flex-row sm:items-end md:px-6">
        <div>
          <h2 id="schedule-heading" className="text-lg font-semibold">
            Buku jadwal angsuran
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Status operasional per {formatDate(asOfDate)}.
          </p>
        </div>
        <p className="data-value text-sm font-semibold">
          {installments.length} baris
        </p>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16 text-right">No.</TableHead>
              <TableHead>Jatuh tempo</TableHead>
              <TableHead className="text-right">Nominal</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Dibayar</TableHead>
              <TableHead className="text-right">
                <span className="sr-only">Aksi</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {installments.map((row) => {
              const currentStatus = getInstallmentStatus({
                dueDate: row.dueDate,
                asOfDate,
                isPaid: Boolean(row.payment),
              })
              return (
                <TableRow key={row.id}>
                  <TableCell className="data-value text-right text-muted-foreground">
                    {String(row.installmentNo).padStart(2, "0")}
                  </TableCell>
                  <TableCell className="font-medium">
                    {formatDate(row.dueDate)}
                  </TableCell>
                  <TableCell className="data-value text-right font-semibold">
                    {formatRupiah(row.installmentAmount)}
                  </TableCell>
                  <TableCell>
                    <InstallmentStatusBadge value={currentStatus} />
                  </TableCell>
                  <TableCell>
                    {row.payment ? (
                      formatDate(row.payment.paidAt)
                    ) : (
                      // #7 FIX: tooltip menjelaskan kolom kosong
                      <span
                        className="text-muted-foreground"
                        title="Belum ada pembayaran tercatat"
                        aria-label="Belum dibayar"
                      >
                        —
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    {row.payment ? null : (
                      <PaymentDialog
                        contractNo={contractNo}
                        installmentId={row.id}
                        installmentNo={row.installmentNo}
                        amount={row.installmentAmount}
                        defaultDate={asOfDate}
                      />
                    )}
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </section>
  )
}
