"use server"

import { redirect } from "next/navigation"
import { z } from "zod"
import { createContract } from "./service"
import { parseCreateContractInput } from "./validation"
import { getPublicErrorMessage } from "@/lib/errors"
import type { ActionResult } from "@/lib/result"
import { getRepository } from "@/repositories"

export async function createContractAction(
  _state: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  let contractNo: string
  try {
    const input = parseCreateContractInput(Object.fromEntries(formData))
    contractNo = input.contractNo
    await createContract(input, await getRepository())
  } catch (error) {
    if (error instanceof z.ZodError) {
      const flattened = z.flattenError(error)
      return {
        success: false,
        message: "Periksa kembali data kontrak.",
        fieldErrors: flattened.fieldErrors as Record<string, string[]>,
      }
    }
    return { success: false, message: getPublicErrorMessage(error) }
  }
  redirect(`/contracts/${encodeURIComponent(contractNo)}`)
}
