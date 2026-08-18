"use client"

import { useFormStatus } from "react-dom"
import { LoaderCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SubmitButton({
  idle,
  pending,
}: {
  idle: string
  pending: string
}) {
  const status = useFormStatus()
  return (
    <Button type="submit" disabled={status.pending}>
      {status.pending ? (
        <LoaderCircle className="animate-spin" aria-hidden="true" />
      ) : null}
      {status.pending ? pending : idle}
    </Button>
  )
}
