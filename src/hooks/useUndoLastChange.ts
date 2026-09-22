import { useState } from "react"

/**
 * One change and how to take it back: the catalog editors offer a one-level
 * undo, and each of their actions reverses with a single request.
 */
export type UndoableChange<TMeta = undefined> = {
  // what the button says, e.g. undo: rename “techno” back to “tekkno”
  label: string
  // what the flash says afterwards, e.g. “techno” renamed back to “tekkno”
  undoneMessage: string
  // the group the change belongs to, so the button sits where the edit was
  // made. optional: a deleted category has no group left
  anchor?: string
  // anything the caller wants back when the undo lands, such as the value for
  // its input. edit maximums uses it, the catalog editors do not
  meta?: TMeta
  method: "POST" | "PUT" | "DELETE"
  body: unknown
}

/**
 * Owns the pending undo and the request that performs it. The caller supplies
 * the endpoint and describes the reversal — it knows what it just did, so it
 * words the label and builds the body — and keeps the flash wording, the
 * refresh, any local state to restore, and the button itself, which the four
 * editors place differently.
 *
 * A failed undo keeps the change, so it can be retried once whatever blocked
 * it is resolved: a name taken again, a member who selected the entry.
 */
export function useUndoLastChange<TMeta = undefined>(options: {
  endpoint: string
  errorMessage: string
  onError: (message: string) => void
  onUndone: (change: UndoableChange<TMeta>) => void
}) {
  const { endpoint, errorMessage, onError, onUndone } = options
  const [lastChange, setLastChange] = useState<UndoableChange<TMeta> | null>(
    null
  )
  const [isUndoing, setIsUndoing] = useState(false)

  const undo = async () => {
    if (!lastChange || isUndoing) {
      return
    }
    setIsUndoing(true)
    try {
      const response = await fetch(endpoint, {
        method: lastChange.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lastChange.body),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        onError(data.error ?? errorMessage)
        return
      }
      onUndone(lastChange)
      setLastChange(null)
    } catch (undoError) {
      onError(undoError instanceof Error ? undoError.message : errorMessage)
    } finally {
      setIsUndoing(false)
    }
  }

  return {
    lastChange,
    remember: setLastChange,
    clearUndo: () => setLastChange(null),
    undo,
    isUndoing,
  }
}
