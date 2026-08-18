import type { ReactNode } from "react"
export function PageHeader({
  title,
  description,
  action,
}: {
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end">
      <div>
        <h1 className="text-2xl font-bold tracking-[-0.03em] md:text-[1.75rem]">
          {title}
        </h1>
        <p className="mt-2 max-w-[68ch] text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
