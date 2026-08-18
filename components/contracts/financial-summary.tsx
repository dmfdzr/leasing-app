import type { Contract } from "@/features/contracts/types"
import { formatRupiah } from "@/lib/format"

function LedgerValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b py-3 last:border-0">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="data-value text-right text-sm font-semibold">{value}</dd>
    </div>
  )
}

export function FinancialSummary({ contract }: { contract: Contract }) {
  return (
    <section
      aria-labelledby="financial-heading"
      className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5 overflow-hidden rounded-2xl border bg-card p-5 md:grid-cols-[1.2fr_1fr] md:p-6"
    >
      <div>
        <h2 id="financial-heading" className="text-base font-semibold">
          Ringkasan pembiayaan
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Snapshot nilai yang disimpan saat kontrak dibuat.
        </p>
        <div className="mt-8">
          <p className="text-xs font-semibold tracking-[0.06em] text-muted-foreground uppercase">
            Angsuran dasar per bulan
          </p>
          <p className="data-value mt-2 text-3xl font-bold tracking-[-0.03em] text-primary">
            {formatRupiah(contract.baseInstallmentAmount)}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Angsuran terakhir dapat berbeda untuk rekonsiliasi.
          </p>
        </div>
      </div>
      <dl className="min-w-0">
        <LedgerValue label="OTR kendaraan" value={formatRupiah(contract.otr)} />
        <LedgerValue
          label="Down payment"
          value={`${formatRupiah(contract.dpAmount)} · ${contract.dpPercentBps / 100}%`}
        />
        <LedgerValue
          label="Pokok utang"
          value={formatRupiah(contract.principalAmount)}
        />
        <LedgerValue
          label="Bunga tahunan"
          value={`${contract.annualInterestRateBps / 100}% p.a.`}
        />
        <LedgerValue
          label="Total bunga"
          value={formatRupiah(contract.totalInterest)}
        />
        <LedgerValue
          label="Total pembiayaan"
          value={formatRupiah(contract.totalFinanced)}
        />
      </dl>
    </section>
  )
}
