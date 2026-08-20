"use client"

import { useActionState, useEffect, useRef, useState } from "react"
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
  // #1 FIX: track submission count so the effect only fires after an actual
  // server round-trip, not on the initial mount where state.success is already true.
  const [submitCount, setSubmitCount] = useState(0)
  const [state, action] = useActionState(recordPaymentAction, initialState)

  useEffect(() => {
    if (submitCount === 0) return
    if (state.success) dialog.current?.close()
  }, [state, submitCount])

  function handleOpen() {
    setSubmitCount(0)
    dialog.current?.showModal()
  }

  function handleClose() {
    dialog.current?.close()
  }

  return (
    <>
      <Button variant="outline" size="sm" onClick={handleOpen}>
        Catat bayar
      </Button>
      <dialog
        ref={dialog}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border bg-popover p-0 text-popover-foreground shadow-[0_24px_70px_-30px_rgba(24,34,28,0.6)] backdrop:bg-foreground/45"
      >
        {/* #1 FIX: increment submitCount on form submission so the effect can distinguish */}
        <form action={action} onSubmit={() => setSubmitCount((c) => c + 1)}>
          <div className="flex items-start justify-between gap-4 border-b p-5">
            <div>
              <h2 className="text-lg font-semibold">Catat pembayaran</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Angsuran #{installmentNo}
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Tutup dialog"
              onClick={handleClose}
            >
              <X aria-hidden="true" />
            </Button>
          </div>
          <div className="space-y-5 p-5">
            <input type="hidden" name="contractNo" value={contractNo} />
            <input type="hidden" name="installmentId" value={installmentId} />
            {/* #2 FIX: hidden field carries the raw number; visible field shows formatted Rupiah */}
            <input type="hidden" name="amount" value={amount} />
            <div className="space-y-2">
              <Label>Nominal penuh</Label>
              <Input
                value={formatRupiah(amount)}
                readOnly
                className="font-semibold text-foreground"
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
            <Button type="button" variant="ghost" onClick={handleClose}>
              Batal
            </Button>
            <SubmitButton idle="Simpan pembayaran" pending="Menyimpan..." />
          </div>
        </form>
      </dialog>
    </>
  )
}
