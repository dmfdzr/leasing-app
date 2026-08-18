import type * as React from "react"
import { cn } from "@/lib/utils"
export function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <table
      className={cn("w-full min-w-[680px] border-collapse text-sm", className)}
      {...props}
    />
  )
}
export function TableHeader({
  className,
  ...props
}: React.ComponentProps<"thead">) {
  return <thead className={cn("border-b bg-muted/55", className)} {...props} />
}
export function TableBody({
  className,
  ...props
}: React.ComponentProps<"tbody">) {
  return <tbody className={cn("divide-y", className)} {...props} />
}
export function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      className={cn("transition-colors hover:bg-muted/35", className)}
      {...props}
    />
  )
}
export function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      className={cn(
        "h-11 px-4 text-left text-xs font-semibold tracking-[0.04em] text-muted-foreground uppercase",
        className
      )}
      {...props}
    />
  )
}
export function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return <td className={cn("px-4 py-3.5 align-middle", className)} {...props} />
}
