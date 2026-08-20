"use client"

import { useActionState } from "react"
import Link from "next/link"
import { createContractAction } from "@/features/contracts/actions"
import type { ActionResult } from "@/lib/result"
import { SubmitButton } from "@/components/submit-button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { buttonVariants } from "@/components/ui/button"

const initialState: ActionResult = { success: true, data: undefined }

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string[]
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error?.[0] ? (
        <p id={`${id}-error`} className="text-xs font-medium text-destructive">
          {error[0]}
        </p>
      ) : hint ? (
        <p className="text-xs leading-5 text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  )
}

export function ContractForm() {
  const [state, action] = useActionState(createContractAction, initialState)
  const errors = state.success ? undefined : state.fieldErrors
  return (
    <form
      action={action}
      className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1fr)_19rem]"
    >
      <Card>
        <CardHeader>
          <CardTitle>Informasi kontrak</CardTitle>
          <CardDescription>
            Masukkan data sumber. Seluruh nilai pembiayaan dihitung ulang dan
            disimpan oleh server.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <Field
            id="contractNo"
            label="Nomor kontrak"
            error={errors?.contractNo}
          >
            <Input
              id="contractNo"
              name="contractNo"
              placeholder="AGR00002"
              aria-invalid={Boolean(errors?.contractNo)}
              aria-describedby={
                errors?.contractNo ? "contractNo-error" : undefined
              }
              required
            />
          </Field>
          <Field id="clientName" label="Nama klien" error={errors?.clientName}>
            <Input
              id="clientName"
              name="clientName"
              placeholder="Nama pelanggan"
              aria-invalid={Boolean(errors?.clientName)}
              required
            />
          </Field>
          <Field
            id="otr"
            label="OTR kendaraan (Rp)"
            hint="Contoh: 240000000 untuk Rp240.000.000"
            error={errors?.otr}
          >
            <Input
              id="otr"
              name="otr"
              type="number"
              min="1"
              step="1"
              placeholder="240000000"
              aria-invalid={Boolean(errors?.otr)}
              required
            />
          </Field>
          <Field id="dpPercent" label="DP (%)" error={errors?.dpPercent}>
            <Input
              id="dpPercent"
              name="dpPercent"
              type="number"
              min="0"
              max="100"
              step="0.01"
              placeholder="20"
              aria-invalid={Boolean(errors?.dpPercent)}
              required
            />
          </Field>
          <Field
            id="tenorMonths"
            label="Tenor (bulan)"
            error={errors?.tenorMonths}
          >
            <Input
              id="tenorMonths"
              name="tenorMonths"
              type="number"
              min="1"
              step="1"
              placeholder="18"
              aria-invalid={Boolean(errors?.tenorMonths)}
              required
            />
          </Field>
          <Field
            id="firstDueDate"
            label="Jatuh tempo pertama"
            error={errors?.firstDueDate}
          >
            <Input
              id="firstDueDate"
              name="firstDueDate"
              type="date"
              aria-invalid={Boolean(errors?.firstDueDate)}
              required
            />
          </Field>
          {!state.success ? (
            <div
              role="alert"
              className="rounded-xl bg-destructive/8 px-4 py-3 text-sm font-medium text-destructive sm:col-span-2"
            >
              {state.message}
            </div>
          ) : null}
          <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:col-span-2 sm:flex-row sm:justify-end">
            <Link
              href="/contracts"
              className={buttonVariants({ variant: "ghost" })}
            >
              Batal
            </Link>
            <SubmitButton idle="Buat kontrak" pending="Membuat kontrak..." />
          </div>
        </CardContent>
      </Card>
      <aside className="rounded-2xl bg-foreground p-5 text-background lg:sticky lg:top-6 lg:self-start">
        <h2 className="font-semibold">Aturan pembiayaan</h2>
        <dl className="mt-5 divide-y divide-background/15 text-sm">
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-background/65">≤ 12 bulan</dt>
            <dd className="data-value">12% p.a.</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-background/65">13–24 bulan</dt>
            <dd className="data-value">14% p.a.</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-background/65">&gt; 24 bulan</dt>
            <dd className="data-value">16,5% p.a.</dd>
          </div>
        </dl>
        <p className="mt-5 text-xs leading-5 text-background/60">
          Angsuran dibulatkan ke ribuan terdekat. Baris terakhir direkonsiliasi
          agar total jadwal tetap tepat.
        </p>
      </aside>
    </form>
  )
}
