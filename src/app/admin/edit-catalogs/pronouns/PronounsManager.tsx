"use client"

import classnames from "classnames"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"

import formStyles from "@/components/form/Form.module.scss"
import InputError, { fieldAria } from "@/components/form/InputError"
import ConfirmModal from "@/components/shared/ConfirmModal"
import DragHandle from "@/components/shared/DragHandle"
import Flash from "@/components/shared/Flash"
import InfoBubble from "@/components/shared/InfoBubble"
import SortableFieldList from "@/components/shared/SortableFieldList"
import { useFlash } from "@/hooks/useFlash"
import { useUndoLastChange } from "@/hooks/useUndoLastChange"
import { scrollToRef } from "@/lib/scroll"
import { pronounsSchema } from "@/lib/validation/schemas"
import type FormError from "@/interfaces/FormError"
import catalogStyles from "@/styles/catalog-editor.module.scss"
import styles from "./Pronouns.module.scss"
import type { PronounsWithCount } from "@/db/models/pronounsCatalogModel"
import { responseError } from "@/lib/http"

type Props = {
  pronouns: PronounsWithCount[]
}

const memberCountLabel = (count: number) =>
  count === 0 ? "no members" : `${count} member${count === 1 ? "" : "s"}`

const PronounsManager = ({ pronouns }: Props) => {
  const router = useRouter()
  const [items, setItems] = useState<PronounsWithCount[]>(pronouns)
  const [newPronouns, setNewPronouns] = useState("")
  const [errors, setErrors] = useState<FormError>({})
  const aria = fieldAria("add-pronouns")
  const [isAdding, setIsAdding] = useState(false)
  const [isSavingOrder, setIsSavingOrder] = useState(false)
  const [deletingKey, setDeletingKey] = useState<string | null>(null)
  const [pronounsToDelete, setPronounsToDelete] =
    useState<PronounsWithCount | null>(null)
  const { flash, clearFlash, showSuccess, deleteSuccess, showError } =
    useFlash()
  const undoRowRef = useRef<HTMLDivElement>(null)

  const {
    lastChange: undoable,
    remember: rememberUndo,
    clearUndo,
    undo,
    isUndoing,
  } = useUndoLastChange<{ order: string[] }>({
    endpoint: "/api/admin/pronouns",
    errorMessage: "failed to restore the set of pronouns",
    onError: showError,
    onUndone: (change) => {
      // the restored set is back in the catalog at its old place. putting it
      // back on screen in that order too keeps the sync effect below from
      // treating it as new and appending it at the end
      const order = change.meta?.order ?? []
      setItems((previous) =>
        order.map(
          (value) =>
            previous.find((item) => item.pronouns === value) ?? {
              pronouns: value,
              rank: 0,
              member_count: 0,
            }
        )
      )
      showSuccess(change.undoneMessage)
      router.refresh()
    },
  })

  useEffect(() => {
    if (undoable) {
      scrollToRef(undoRowRef, "center")
    }
  }, [undoable])

  // adding or deleting refreshes the catalog, which must not throw away an
  // order that is dragged but not saved yet: what comes back is sorted by the
  // order on screen, and a set that is new to this list goes to the end
  useEffect(() => {
    setItems((previous) => {
      const order = previous.map((item) => item.pronouns)
      return [...pronouns].sort((a, b) => {
        const indexA = order.indexOf(a.pronouns)
        const indexB = order.indexOf(b.pronouns)
        if (indexA === -1 && indexB === -1) {
          return a.rank - b.rank
        }
        if (indexA === -1) {
          return 1
        }
        if (indexB === -1) {
          return -1
        }
        return indexA - indexB
      })
    })
  }, [pronouns])

  const orderChanged =
    items.length === pronouns.length &&
    items.some((item, index) => item.pronouns !== pronouns[index]?.pronouns)

  // dragging only rearranges the list on screen. nothing is written until the
  // admin saves, so trying an order out and dropping it again costs nothing
  const handleReorder = (reordered: PronounsWithCount[]) => {
    clearFlash()
    // the pending undo names the place a deleted set had in the saved order,
    // which a drag is about to make meaningless
    clearUndo()
    setItems(reordered)
  }

  const handleUndoOrder = () => {
    clearFlash()
    setItems(pronouns)
  }

  // the whole list is sent and renumbered to 10, 20, 30 … server-side
  const handleSaveOrder = async () => {
    clearFlash()
    setIsSavingOrder(true)

    try {
      const response = await fetch("/api/admin/pronouns", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ordered: items.map((item) => item.pronouns) }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        showError(responseError(response, data, "failed to save the new order"))
        return
      }
      showSuccess("order saved")
      clearUndo()
      router.refresh()
    } catch (orderError) {
      showError(
        orderError instanceof Error
          ? orderError.message
          : "failed to save the new order"
      )
    } finally {
      setIsSavingOrder(false)
    }
  }

  const handleAdd = async () => {
    clearFlash()
    const parsed = pronounsSchema.safeParse({ pronouns: newPronouns })
    if (!parsed.success) {
      setErrors(parsed.error.flatten((i) => i.message).fieldErrors)
      return
    }
    setErrors({})

    setIsAdding(true)
    try {
      const response = await fetch("/api/admin/pronouns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      })
      const data = (await response.json()) as {
        error?: string
        errors?: FormError
      }
      if (!response.ok) {
        if (data.errors) {
          setErrors(data.errors)
        } else {
          showError(responseError(response, data, "failed to add the pronouns"))
        }
        return
      }
      showSuccess("pronouns added")
      clearUndo()
      setNewPronouns("")
      router.refresh()
    } catch (addError) {
      showError(
        addError instanceof Error
          ? addError.message
          : "failed to add the pronouns"
      )
    } finally {
      setIsAdding(false)
    }
  }

  const confirmDelete = async () => {
    if (!pronounsToDelete) {
      return
    }
    const value = pronounsToDelete.pronouns
    // the saved order, still holding the set that is about to go: it is what
    // puts the set back in its place when the delete is undone
    const previousOrder = pronouns.map((item) => item.pronouns)
    setDeletingKey(value)
    clearFlash()

    try {
      const response = await fetch("/api/admin/pronouns", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pronouns: value }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        setPronounsToDelete(null)
        showError(
          responseError(response, data, "failed to delete the pronouns")
        )
        return
      }
      deleteSuccess("pronouns deleted")
      rememberUndo({
        label: `undo delete pronouns “${value}”`,
        undoneMessage: `“${value}” restored`,
        method: "POST",
        body: { pronouns: value, restoreOrder: previousOrder },
        meta: { order: previousOrder },
      })
      setPronounsToDelete(null)
      router.refresh()
    } catch (deleteError) {
      setPronounsToDelete(null)
      showError(
        deleteError instanceof Error
          ? deleteError.message
          : "failed to delete the pronouns"
      )
    } finally {
      setDeletingKey(null)
    }
  }

  return (
    <section className={styles.pronounsEditor}>
      <Flash flash={flash} onClear={clearFlash} />

      {undoable && (
        <div className={catalogStyles.undoRow} ref={undoRowRef}>
          <button
            type="button"
            className={catalogStyles.undo}
            onClick={undo}
            disabled={isUndoing || isSavingOrder || deletingKey !== null}
          >
            {undoable.label}
          </button>
        </div>
      )}

      {items.length === 0 ? (
        <p className={styles.emptyState}>no pronouns yet…</p>
      ) : (
        <div className={styles.pronounsList}>
          <SortableFieldList
            items={items}
            getId={(item) => item.pronouns}
            onReorder={handleReorder}
            layout="stack"
            renderItem={({ item, handleProps }) => {
              const deletable = item.member_count === 0
              return (
                <>
                  <DragHandle {...handleProps} />
                  <div className={styles.pronounsRow}>
                    <span className={styles.pronounsValue}>
                      {item.pronouns}
                    </span>
                    <span className={styles.pronounsCount}>
                      {item.member_count === 0 ? (
                        memberCountLabel(item.member_count)
                      ) : (
                        <Link
                          className={styles.memberLink}
                          href={{
                            pathname: "/admin/admin-members",
                            query: { pronouns: item.pronouns },
                          }}
                        >
                          {memberCountLabel(item.member_count)}
                        </Link>
                      )}
                    </span>
                    <button
                      type="button"
                      className={styles.pronounsDelete}
                      onClick={() => setPronounsToDelete(item)}
                      disabled={
                        !deletable ||
                        isSavingOrder ||
                        deletingKey === item.pronouns
                      }
                      title={
                        deletable
                          ? undefined
                          : "members still use this set of pronouns; change their pronouns first"
                      }
                    >
                      delete
                    </button>
                  </div>
                </>
              )
            }}
          />
        </div>
      )}

      {orderChanged && (
        <div className={styles.orderActions}>
          <button
            type="button"
            className={styles.orderSave}
            onClick={handleSaveOrder}
            disabled={isSavingOrder}
          >
            {isSavingOrder ? "saving…" : "save order"}
          </button>
          <button
            type="button"
            className={styles.orderUndo}
            onClick={handleUndoOrder}
            disabled={isSavingOrder}
          >
            undo
          </button>
        </div>
      )}

      <div className={styles.addPronouns}>
        <h2>add a set of pronouns</h2>
        <div className={classnames(formStyles.formGroup, styles.addField)}>
          <div className={formStyles.labelGroup}>
            <label htmlFor="new-pronouns" className={formStyles.label}>
              pronouns
              <span className={formStyles.asterisk}>*</span>
            </label>
            <InfoBubble>
              a set of pronouns as the members will see it in their profile
              settings. it is stored in lower case and can have a maximum of 40
              characters. <br />
              <br />a new set is added at the end of the list. drag it to the
              place where you want it and save the new order.
            </InfoBubble>
          </div>
          <input
            id="new-pronouns"
            type="text"
            value={newPronouns}
            onChange={(event) => {
              setNewPronouns(event.target.value)
              setErrors({})
            }}
            placeholder="enter a set of pronouns"
            className={classnames(formStyles.input, {
              [formStyles.inputError]: errors.pronouns,
            })}
            {...aria.props("pronouns", errors.pronouns)}
          />
          {errors.pronouns && (
            <InputError id={aria.id("pronouns")} error={errors.pronouns[0]} />
          )}
        </div>
        <button
          type="button"
          className={classnames(
            formStyles.submitButton,
            catalogStyles.addButton
          )}
          onClick={handleAdd}
          disabled={isAdding}
        >
          {isAdding ? "adding…" : "add new pronouns"}
        </button>
      </div>

      {pronounsToDelete && (
        <ConfirmModal
          heading="delete pronouns?"
          confirmLabel={deletingKey ? "deleting…" : "delete pronouns"}
          busy={deletingKey !== null}
          onConfirm={confirmDelete}
          onCancel={() => setPronounsToDelete(null)}
        >
          this will permanently remove “{pronounsToDelete.pronouns}” from the
          catalog
        </ConfirmModal>
      )}
    </section>
  )
}

export default PronounsManager
