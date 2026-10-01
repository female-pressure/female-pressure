import { useState } from "react"
import { responseError } from "@/lib/http"

// one change and the single request that takes it back
export type UndoableChange<TMeta = undefined> = {
  // the undo button's text
  label: string
  // the flash after the undo
  undoneMessage: string
  // where the button sits; none for a deleted category
  anchor?: string
  // handed back when the undo lands (edit maximums)
  meta?: TMeta
  method: "POST" | "PUT" | "DELETE"
  body: unknown
}

/**
 * The pending undo and its request. The caller words the label, builds the
 * body and places the button. A failed undo is kept, so it can be retried.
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
        onError(responseError(response, data, errorMessage))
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
