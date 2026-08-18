import { Skeleton } from "@/components/ui/skeleton"
export default function Loading() {
  return (
    <div aria-label="Memuat halaman" className="space-y-5">
      <Skeleton className="h-9 w-56" />
      <Skeleton className="h-5 w-full max-w-lg" />
      <Skeleton className="h-80 w-full" />
    </div>
  )
}
