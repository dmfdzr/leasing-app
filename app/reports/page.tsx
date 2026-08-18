import Link from "next/link"
import { PageHeader } from "@/components/page-header"
import { DueReport } from "@/components/reports/due-report"
import { OverdueReport } from "@/components/reports/overdue-report"
import { ReportFilter } from "@/components/reports/report-filter"
import { cn } from "@/lib/utils"
import { listContracts } from "@/features/contracts/service"
import { getDueReport, getOverdueReport } from "@/features/reports/service"
import { reportQuerySchema } from "@/features/reports/validation"
import { getRepository } from "@/repositories"

export const dynamic = "force-dynamic"
export const metadata = { title: "Laporan" }
type Query = {
  view?: string | string[]
  contractNo?: string | string[]
  asOfDate?: string | string[]
}

export default async function ReportsPage({
  searchParams,
}: {
  searchParams: Promise<Query>
}) {
  const repository = await getRepository()
  const contracts = await listContracts(repository)
  const params = await searchParams
  const view = params.view === "overdue" ? "overdue" : "due"
  const fallbackContract = contracts[0]?.contractNo ?? ""
  const candidate = {
    contractNo:
      typeof params.contractNo === "string"
        ? params.contractNo
        : fallbackContract,
    asOfDate:
      typeof params.asOfDate === "string" ? params.asOfDate : "2024-08-14",
  }
  const parsed = reportQuerySchema.safeParse(candidate)
  const query = parsed.success
    ? {
        contractNo: parsed.data.contractNo.toUpperCase(),
        asOfDate: parsed.data.asOfDate as `${number}-${number}-${number}`,
      }
    : null
  const tabClass =
    "rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/25"
  const queryString = (nextView: string) =>
    `?view=${nextView}&contractNo=${encodeURIComponent(candidate.contractNo)}&asOfDate=${candidate.asOfDate}`

  return (
    <>
      <PageHeader
        title="Laporan pembiayaan"
        description="Gunakan tanggal acuan eksplisit untuk menelusuri kewajiban terjadwal dan keterlambatan secara historis."
      />
      <div
        className="mb-5 inline-flex rounded-xl bg-muted p-1"
        aria-label="Jenis laporan"
      >
        <Link
          href={queryString("due")}
          className={cn(
            tabClass,
            view === "due"
              ? "bg-card text-foreground shadow-[0_2px_8px_-6px_rgba(24,34,28,0.5)]"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Jatuh tempo
        </Link>
        <Link
          href={queryString("overdue")}
          className={cn(
            tabClass,
            view === "overdue"
              ? "bg-card text-foreground shadow-[0_2px_8px_-6px_rgba(24,34,28,0.5)]"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Terlambat & denda
        </Link>
      </div>
      {contracts.length ? (
        <>
          <ReportFilter
            contracts={contracts}
            contractNo={candidate.contractNo}
            asOfDate={candidate.asOfDate}
            view={view}
          />
          {!query ? (
            <p
              role="alert"
              className="mt-5 rounded-xl bg-destructive/8 p-4 text-sm font-medium text-destructive"
            >
              Filter laporan tidak valid. Periksa kontrak dan tanggal acuan.
            </p>
          ) : view === "due" ? (
            <DueReport report={await getDueReport(query, repository)} />
          ) : (
            <OverdueReport report={await getOverdueReport(query, repository)} />
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-dashed bg-card px-6 py-14 text-center">
          <h2 className="font-semibold">Belum ada kontrak untuk dilaporkan</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Buat kontrak terlebih dahulu agar jadwal dapat dihitung.
          </p>
        </div>
      )}
    </>
  )
}
