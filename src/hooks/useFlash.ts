import { useState } from "react"

type FlashVariant = "success" | "error" | "warning" | "notice" | "deleted"

export type FlashState = {
  message: string
  variant: FlashVariant
  duration?: number
} | null

/**
 * Owns a single flash message (message + variant) plus the helpers to set and
 * clear it. Pair with the <Flash> component, which renders it and clears the
 * state on dismiss/timeout — so callers never hand-write the clear callback and
 * a dismissed message can't replay on navigation.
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
    showNotice: (message: string) => setFlash({ message, variant: "notice" }),
    deleteSuccess: (message: string) =>
      setFlash({ message, variant: "deleted" }),
    // for callers that also surface the error elsewhere (e.g. inside a modal)
    errorMessage: flash?.variant === "error" ? flash.message : null,
  }
}
