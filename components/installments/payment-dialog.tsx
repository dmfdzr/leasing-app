"use client"

import { useActionState, useEffect, useRef } from "react"
import { X } from "lucide-react"
import { recordPaymentAction } from "@/features/payments/actions"
import type { ActionResult } from "@/lib/result"
import { formatRupiah } from "@/lib/format"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SubmitButton } from "@/components/submit-button"

const initialState: ActionResult = { success: true, data: undefined }

export function PaymentDialog({
  contractNo,
  installmentId,
  installmentNo,
  amount,
  defaultDate,
}: {
  contractNo: string
  installmentId: string
  installmentNo: number
  amount: number
  defaultDate: string
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [state, action] = useActionState(recordPaymentAction, initialState)
  useEffect(() => {
    if (state.success) dialog.current?.close()
  }, [state])
  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => dialog.current?.showModal()}
      >
        Catat bayar
      </Button>
      <dialog
        ref={dialog}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border bg-popover p-0 text-popover-foreground shadow-[0_24px_70px_-30px_rgba(24,34,28,0.6)] backdrop:bg-foreground/45"
      >
        <form action={action}>
          <div className="flex items-start justify-between gap-4 border-b p-5">
            <div>
              <h2 className="text-lg font-semibold">Catat pembayaran</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Angsuran #{installmentNo} · {formatRupiah(amount)}
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Tutup dialog"
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden="true" />
            </Button>
          </div>
          <div className="space-y-5 p-5">
            <input type="hidden" name="contractNo" value={contractNo} />
            <input type="hidden" name="installmentId" value={installmentId} />
            <div className="space-y-2">
              <Label htmlFor={`amount-${installmentId}`}>Nominal penuh</Label>
              <Input
                id={`amount-${installmentId}`}
                name="amount"
                value={amount}
                readOnly
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`paidAt-${installmentId}`}>
                Tanggal pembayaran
              </Label>
              <Input
                id={`paidAt-${installmentId}`}
                name="paidAt"
                type="date"
                defaultValue={defaultDate}
                required
              />
            </div>
            {!state.success ? (
              <p
                role="alert"
                className="rounded-xl bg-destructive/8 p-3 text-sm font-medium text-destructive"
              >
                {state.message}
              </p>
            ) : null}
          </div>
          <div className="flex justify-end gap-3 border-t p-5">
            <Button
              type="button"
              variant="ghost"
              onClick={() => dialog.current?.close()}
            >
              Batal
            </Button>
            <SubmitButton idle="Simpan pembayaran" pending="Menyimpan..." />
          </div>
        </form>
      </dialog>
    </>
  )
}
