import { useState } from "react"

/**
 * The shared "delete a row behind a confirm modal" flow of the admin list
 * managers: the pending item, the key in flight, the error, and the
 * request/confirm/cancel handlers.
 *
 * Callers supply what varies: `keyOf` for row identity, `request` for the
 * DELETE itself, `onDeleted` for the local cleanup, and a fallback
 * `errorMessage`.
 */
export function useRowDelete<T>(options: {
  keyOf: (item: T) => string
  request: (item: T) => Promise<Response>
  onDeleted: (item: T) => void
  errorMessage: string
}) {
  const { keyOf, request, onDeleted, errorMessage } = options
  const [itemToDelete, setItemToDelete] = useState<T | null>(null)
  const [deletingKey, setDeletingKey] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const requestDelete = (item: T) => {
    setDeleteError(null)
    setItemToDelete(item)
  }

  const cancelDelete = () => {
    setItemToDelete(null)
    setDeleteError(null)
  }

  const confirmDelete = async () => {
    if (!itemToDelete) {
      return
    }
    const item = itemToDelete
    setDeletingKey(keyOf(item))
    setDeleteError(null)

    try {
      const response = await request(item)
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        setDeleteError(data.error ?? errorMessage)
        return
      }
      setItemToDelete(null)
      onDeleted(item)
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : errorMessage)
    } finally {
      setDeletingKey(null)
    }
  }

  return {
    itemToDelete,
    deletingKey,
    deleteError,
    clearDeleteError: () => setDeleteError(null),
    requestDelete,
    cancelDelete,
    confirmDelete,
  }
}
