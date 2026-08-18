import Link from "next/link"
import { FileQuestion } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center py-20 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-muted text-muted-foreground">
        <FileQuestion aria-hidden="true" />
      </span>
      <h1 className="mt-5 text-xl font-bold">Data tidak ditemukan</h1>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        Kontrak atau halaman yang Anda cari tidak tersedia.
      </p>
      <Link href="/contracts" className={buttonVariants({ className: "mt-6" })}>
        Kembali ke kontrak
      </Link>
    </div>
  )
}
