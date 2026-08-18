import type * as React from "react"
import { cn } from "@/lib/utils"
type BadgeProps = React.ComponentProps<"span"> & {
  variant?: "neutral" | "success" | "warning" | "danger" | "info"
}
const variants = {
  neutral: "bg-muted text-muted-foreground",
  success: "bg-success/12 text-success",
  warning: "bg-warning/14 text-warning-foreground",
  danger: "bg-destructive/10 text-destructive",
  info: "bg-info/12 text-info",
}
export function Badge({
  className,
  variant = "neutral",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-6 items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}
