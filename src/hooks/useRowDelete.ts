import { useState } from "react"

/**
 * Owns the shared "delete a row behind a confirm modal" flow for the admin list
 * managers: the pending item, the in-flight key, and the delete error, plus the
 * request/confirm/cancel handlers.
 *
 * Callers supply the parts that vary: `keyOf` (row identity), `request` (the
 * actual DELETE fetch, so endpoint/payload stay per-page), `onDeleted` (remove
 * the row from local state, clear any edit selection, flash success, refresh),
 * and the fallback `errorMessage`.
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
