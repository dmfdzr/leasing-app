import { Skeleton } from "@/components/ui/skeleton"
export default function Loading() {
  return (
    <div className="grid gap-5 lg:grid-cols-[17rem_1fr]">
      <Skeleton className="h-80" />
      <Skeleton className="h-80" />
      <Skeleton className="h-96 lg:col-span-2" />
    </div>
  )
}
