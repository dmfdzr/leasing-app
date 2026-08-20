import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowLeft, CalendarDays, CarFront } from "lucide-react"
import Link from "next/link"
import { FinancialSummary } from "@/components/contracts/financial-summary"
import { InstallmentTable } from "@/components/installments/installment-table"
import { buttonVariants } from "@/components/ui/button"
import { getContract } from "@/features/contracts/service"
import { todayIsoDate } from "@/features/installments/domain/date"
import { formatDate } from "@/lib/format"
import { getRepository } from "@/repositories"

export const dynamic = "force-dynamic"

// #5 FIX: dynamic title per kontrak
export async function generateMetadata({
  params,
}: {
  params: Promise<{ contractNo: string }>
}): Promise<Metadata> {
  const { contractNo } = await params
  return { title: decodeURIComponent(contractNo) }
}

export default async function ContractDetailPage({
  params,
}: {
  params: Promise<{ contractNo: string }>
}) {
  const { contractNo } = await params
  const aggregate = await getContract(contractNo, await getRepository())
  if (!aggregate) notFound()
  const today = todayIsoDate()
  return (
    <div>
      <Link
        href="/contracts"
        className={buttonVariants({
          variant: "ghost",
          size: "sm",
          className: "mb-5 -ml-2",
        })}
      >
        <ArrowLeft aria-hidden="true" /> Semua kontrak
      </Link>
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="relative w-full max-w-full min-w-0 overflow-hidden rounded-2xl bg-foreground p-6 text-background lg:row-span-2">
          <div
            className="absolute inset-y-0 left-0 w-2 bg-primary"
            aria-hidden="true"
          />
          <p className="text-xs font-semibold tracking-[0.12em] text-background/55 uppercase">
            Nomor kontrak
          </p>
          <h1 className="data-value mt-3 text-2xl font-bold tracking-[-0.03em] break-all">
            {aggregate.contract.contractNo}
          </h1>
          <p className="mt-2 text-lg font-medium text-background/80">
            {aggregate.contract.clientName}
          </p>
          <dl className="mt-9 divide-y divide-background/15 text-sm">
            <div className="flex items-center gap-3 py-4">
              <CalendarDays
                className="size-4 text-background/55"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-background/55">
                  Jatuh tempo pertama
                </dt>
                <dd className="mt-1 font-medium">
                  {formatDate(aggregate.contract.firstDueDate)}
                </dd>
              </div>
            </div>
            <div className="flex items-center gap-3 py-4">
              <CarFront
                className="size-4 text-background/55"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs text-background/55">Tenor pembiayaan</dt>
                <dd className="mt-1 font-medium">
                  {aggregate.contract.tenorMonths} bulan
                </dd>
              </div>
            </div>
          </dl>
          <p className="mt-8 max-w-full text-xs leading-5 break-words text-background/55">
            Snapshot kontrak tidak berubah ketika tier bunga baru diterapkan
            pada kontrak mendatang.
          </p>
        </aside>
        <FinancialSummary contract={aggregate.contract} />
        <div className="min-w-0 lg:col-start-1 lg:col-end-3">
          <InstallmentTable
            contractNo={aggregate.contract.contractNo}
            installments={aggregate.installments}
            asOfDate={today}
          />
        </div>
      </div>
    </div>
  )
}
