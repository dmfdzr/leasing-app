import Link from "next/link"
import { FilePlus2 } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"

export function ContractEmptyState() {
  return (
    <div className="rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
      <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-muted text-muted-foreground">
        <FilePlus2 aria-hidden="true" />
      </span>
      <h2 className="mt-5 text-lg font-semibold">Belum ada kontrak</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
        Buat kontrak pertama untuk menghitung pembiayaan dan menghasilkan jadwal
        angsuran otomatis.
      </p>
      <Link
        href="/contracts/new"
        className={buttonVariants({ className: "mt-6" })}
      >
        Buat kontrak
      </Link>
    </div>
  )
}
