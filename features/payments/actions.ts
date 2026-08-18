"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"
import { recordPayment } from "./service"
import { parseRecordPaymentInput } from "./validation"
import { getPublicErrorMessage } from "@/lib/errors"
import type { ActionResult } from "@/lib/result"
import { getRepository } from "@/repositories"

export async function recordPaymentAction(
  _state: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const contractNo = String(formData.get("contractNo") ?? "")
  try {
    const input = parseRecordPaymentInput(Object.fromEntries(formData))
    await recordPayment(input, await getRepository())
  } catch (error) {
    if (error instanceof z.ZodError)
      return {
        success: false,
        message: "Tanggal atau nominal pembayaran tidak valid.",
      }
    return { success: false, message: getPublicErrorMessage(error) }
  }
  revalidatePath(`/contracts/${encodeURIComponent(contractNo)}`)
  revalidatePath("/reports")
  return { success: true, data: undefined }
}
