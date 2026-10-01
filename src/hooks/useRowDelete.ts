import { useState } from "react"
import { responseError } from "@/lib/http"

/**
 * Deleting a row behind a confirm dialog. A failure closes the dialog and goes
 * to `onError`.
 */
export function useRowDelete<T>(options: {
  keyOf: (item: T) => string
  request: (item: T) => Promise<Response>
  onDeleted: (item: T) => void
  onError: (message: string) => void
  errorMessage: string
}) {
  const { keyOf, request, onDeleted, onError, errorMessage } = options
  const [itemToDelete, setItemToDelete] = useState<T | null>(null)
  const [deletingKey, setDeletingKey] = useState<string | null>(null)

  const requestDelete = (item: T) => setItemToDelete(item)

  const cancelDelete = () => setItemToDelete(null)

  const confirmDelete = async () => {
    if (!itemToDelete) {
      return
    }
    const item = itemToDelete
    setDeletingKey(keyOf(item))

    try {
      const response = await request(item)
      const data = (await response.json()) as { error?: string }
      setItemToDelete(null)
      if (!response.ok) {
        onError(responseError(response, data, errorMessage))
        return
      }
      onDeleted(item)
    } catch (error) {
      setItemToDelete(null)
      onError(error instanceof Error ? error.message : errorMessage)
    } finally {
      setDeletingKey(null)
    }
  }

  return {
    itemToDelete,
    deletingKey,
    requestDelete,
    cancelDelete,
    confirmDelete,
  }
}
