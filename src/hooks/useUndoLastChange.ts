import { useState } from "react"

/**
 * One change, and how to take it back. The catalog editors each offer a
 * one-level undo of the last thing that was saved; every one of their actions
 * reverses with a single request to the endpoint they already use.
 */
export type UndoableChange<TMeta = undefined> = {
  // what the button says, e.g. undo: rename “techno” back to “tekkno”
  label: string
  // what the flash says afterwards, e.g. “techno” renamed back to “tekkno”
  undoneMessage: string
  // the group the change belongs to, so the button can sit where the edit was
  // made rather than at the top of a long page. optional: some changes (a
  // deleted category) have no group left to sit above
  anchor?: string
  // anything the caller needs back when the undo lands, e.g. the value to put
  // into the input it came from. edit maximums uses it; the catalog editors
  // have nothing to restore locally and leave it out
  meta?: TMeta
  method: "POST" | "PUT" | "DELETE"
  body: unknown
}

/**
 * Owns the pending undo and the request that performs it. Callers supply the
 * endpoint and, when an action succeeds, describe its reversal — they know what
 * they just did, so they word the label and build the body.
 *
 * What stays with the caller: the flash wording, `router.refresh()` and any
 * local state to put back (`onUndone`), and the button itself, rendered from
 * `lastChange.label` — the four editors place it differently.
 *
 * A failed undo keeps the change so it can be retried once whatever blocked it
 * is resolved: a name taken again in the meantime, or a member who has since
 * selected the entry that would be removed.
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
