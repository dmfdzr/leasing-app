"use client"
import { AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center py-20 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-destructive/10 text-destructive">
        <AlertTriangle aria-hidden="true" />
      </span>
      <h1 className="mt-5 text-xl font-bold">Data belum dapat ditampilkan</h1>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        Periksa konfigurasi sumber data atau coba memuat ulang halaman.
      </p>
      <Button className="mt-6" onClick={reset}>
        Coba lagi
      </Button>
    </div>
  )
}
