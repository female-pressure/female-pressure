import { useState } from "react"

import type UnsentMail from "@/interfaces/UnsentMail"

type FlashVariant = "success" | "error" | "warning" | "notice" | "deleted"

export type FlashState = {
  message: string
  variant: FlashVariant
  duration?: number
  mail?: UnsentMail // its address in the message becomes a mailto link
} | null

/**
 * One flash message and the helpers to set and clear it. <Flash> renders it and
 * clears it on dismiss or timeout, so no caller writes that callback and a
 * dismissed message does not come back on the next navigation.
 */
export function useFlash() {
  const [flash, setFlash] = useState<FlashState>(null)

  return {
    flash,
    clearFlash: () => setFlash(null),
    showSuccess: (message: string) => setFlash({ message, variant: "success" }),
    showError: (message: string) => setFlash({ message, variant: "error" }),
    // duration 0 keeps it until it is dismissed
    showWarning: (message: string, duration?: number) =>
      setFlash({ message, variant: "warning", duration }),
    // done: what went through although its mail did not
    showUnsentMail: (done: string, mail: UnsentMail) =>
      setFlash({
        message: `${done}, but the email could not be sent. please write to ${mail.to} yourself`,
        variant: "warning",
        duration: 0,
        mail,
      }),
    showNotice: (message: string) => setFlash({ message, variant: "notice" }),
    deleteSuccess: (message: string) =>
      setFlash({ message, variant: "deleted" }),
    // for callers that also surface the error elsewhere (e.g. inside a modal)
    errorMessage: flash?.variant === "error" ? flash.message : null,
  }
}
