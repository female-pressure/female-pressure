"use client"

import classnames from "classnames"
import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"

import formStyles from "@/components/form/Form.module.scss"
import InputError, {
  fieldAria,
  invalidAria,
} from "@/components/form/InputError"
import Flash from "@/components/shared/Flash"
import ConfirmModal from "@/components/shared/ConfirmModal"
import InfoBubble from "@/components/shared/InfoBubble"
import { useFlash } from "@/hooks/useFlash"
import { useUndoLastChange } from "@/hooks/useUndoLastChange"
import { deleteKey } from "@/lib/object"
import { scrollToRef } from "@/lib/scroll"
import { linkCategorySchema } from "@/lib/validation/schemas"
import type FormError from "@/interfaces/FormError"
import catalogStyles from "@/styles/catalog-editor.module.scss"
import styles from "./LinkCategories.module.scss"
import type { CategoryWithCount } from "@/db/models/linksModel"
import { responseError } from "@/lib/http"

type Props = {
  categories: CategoryWithCount[]
}

const titlesFromProps = (
  categories: CategoryWithCount[]
): Record<string, string> =>
  Object.fromEntries(categories.map((c) => [c.category, c.cat_title]))

const linkCountLabel = (count: number) =>
  count === 0 ? "no links" : `${count} link${count === 1 ? "" : "s"}`

const LinkCategoriesManager = ({ categories }: Props) => {
  const router = useRouter()
  const [titles, setTitles] = useState<Record<string, string>>(() =>
    titlesFromProps(categories)
  )
  const [newKey, setNewKey] = useState("")
  const [newTitle, setNewTitle] = useState("")
  const [errors, setErrors] = useState<FormError>({})
  const aria = fieldAria("add-category")
  const [refusedRows, setRefusedRows] = useState<Record<string, boolean>>({})
  const [savingKey, setSavingKey] = useState<string | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const [deletingKey, setDeletingKey] = useState<string | null>(null)
  const [categoryToDelete, setCategoryToDelete] =
    useState<CategoryWithCount | null>(null)
  const { flash, clearFlash, showSuccess, deleteSuccess, showError } =
    useFlash()

  const undoRowRef = useRef<HTMLDivElement>(null)

  const {
    lastChange: undoable,
    remember: rememberUndo,
    clearUndo,
    undo,
    isUndoing,
  } = useUndoLastChange({
    endpoint: "/api/admin/link-categories",
    errorMessage: "failed to undo the last change",
    onError: showError,
    onUndone: (change) => {
      showSuccess(change.undoneMessage)
      router.refresh()
    },
  })

  // the list can be long, and the undo always renders above it
  useEffect(() => {
    if (undoable) {
      scrollToRef(undoRowRef, "center")
    }
  }, [undoable])

  useEffect(() => {
    setTitles(titlesFromProps(categories))
  }, [categories])

  const originalTitle = (category: string) =>
    categories.find((c) => c.category === category)?.cat_title ?? ""

  const handleSaveTitle = async (category: string) => {
    const previousTitle = originalTitle(category)
    clearFlash()
    const parsed = linkCategorySchema.safeParse({
      category,
      cat_title: titles[category] ?? "",
    })
    if (!parsed.success) {
      setRefusedRows((prev) => ({ ...prev, [category]: true }))
      showError(parsed.error.issues[0].message)
      return
    }
    const catTitle = parsed.data.cat_title

    setSavingKey(category)
    try {
      const response = await fetch("/api/admin/link-categories", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        showError(responseError(response, data, "failed to update category"))
        return
      }
      showSuccess("category updated")
      rememberUndo({
        label: `undo rename category “${previousTitle}” to “${catTitle}”`,
        undoneMessage: `renamed back to “${previousTitle}”`,
        method: "PUT",
        body: { category, cat_title: previousTitle },
      })
      router.refresh()
    } catch (updateError) {
      showError(
        updateError instanceof Error
          ? updateError.message
          : "failed to update category"
      )
    } finally {
      setSavingKey(null)
    }
  }

  const handleAdd = async () => {
    clearFlash()
    const parsed = linkCategorySchema.safeParse({
      category: newKey,
      cat_title: newTitle,
    })
    if (!parsed.success) {
      setErrors(parsed.error.flatten((i) => i.message).fieldErrors)
      return
    }
    setErrors({})

    setIsAdding(true)
    try {
      const response = await fetch("/api/admin/link-categories", {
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
          showError(responseError(response, data, "failed to add category"))
        }
        return
      }
      showSuccess("category added")
      // no undo: the new category is in the list, with no links and so
      // deletable. clearing keeps the row from offering an older action
      clearUndo()
      setNewKey("")
      setNewTitle("")
      router.refresh()
    } catch (addError) {
      showError(
        addError instanceof Error ? addError.message : "failed to add category"
      )
    } finally {
      setIsAdding(false)
    }
  }

  const confirmDelete = async () => {
    if (!categoryToDelete) {
      return
    }
    const { category, cat_title: deletedTitle } = categoryToDelete
    setDeletingKey(category)
    clearFlash()

    try {
      const response = await fetch("/api/admin/link-categories", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        setCategoryToDelete(null)
        showError(responseError(response, data, "failed to delete category"))
        return
      }
      deleteSuccess("category deleted")
      rememberUndo({
        label: `undo delete category “${deletedTitle}”`,
        undoneMessage: `“${deletedTitle}” restored`,
        method: "POST",
        body: { category, cat_title: deletedTitle },
      })
      setCategoryToDelete(null)
      router.refresh()
    } catch (deleteError) {
      setCategoryToDelete(null)
      showError(
        deleteError instanceof Error
          ? deleteError.message
          : "failed to delete category"
      )
    } finally {
      setDeletingKey(null)
    }
  }

  return (
    <section>
      <Flash flash={flash} onClear={clearFlash} />

      {undoable && (
        <div className={catalogStyles.undoRow} ref={undoRowRef}>
          <button
            type="button"
            className={catalogStyles.undo}
            onClick={undo}
            disabled={isUndoing || savingKey !== null || deletingKey !== null}
          >
            {undoable.label}
          </button>
        </div>
      )}

      <div className={styles.categoryList}>
        {categories.map((category) => {
          const value = titles[category.category] ?? ""
          const dirty =
            value.trim() !== "" &&
            value.trim() !== originalTitle(category.category)
          const deletable = category.link_count === 0
          return (
            <div key={category.category} className={styles.categoryRow}>
              <span className={styles.categoryKey}>{category.category}</span>
              <input
                type="text"
                value={value}
                onChange={(event) => {
                  setTitles((prev) => ({
                    ...prev,
                    [category.category]: event.target.value,
                  }))
                  setRefusedRows((prev) => deleteKey(prev, category.category))
                }}
                className={classnames(
                  formStyles.input,
                  styles.categoryTitleInput,
                  { [formStyles.inputError]: refusedRows[category.category] }
                )}
                {...invalidAria(refusedRows[category.category])}
              />
              <span className={styles.categoryCount}>
                {linkCountLabel(category.link_count)}
              </span>
              <button
                type="button"
                className={styles.categorySave}
                onClick={() => handleSaveTitle(category.category)}
                disabled={!dirty || savingKey === category.category}
              >
                {savingKey === category.category ? "saving…" : "save"}
              </button>
              <button
                type="button"
                className={styles.categoryDelete}
                onClick={() => setCategoryToDelete(category)}
                disabled={!deletable || deletingKey === category.category}
                title={
                  deletable
                    ? undefined
                    : "this category still has links; move or delete them first"
                }
              >
                delete
              </button>
            </div>
          )
        })}
      </div>

      <div className={styles.addCategory}>
        <h2>add a category</h2>
        <div className={styles.addFields}>
          <div className={formStyles.formGroup}>
            <div className={formStyles.labelGroup}>
              <label htmlFor="new-category-key" className={formStyles.label}>
                key
                <span className={formStyles.asterisk}>*</span>
              </label>
              <InfoBubble>
                a short name for the category, either one word or two joined by
                a hyphen, with no spaces [e.g. blogs-en].
              </InfoBubble>
            </div>
            <input
              id="new-category-key"
              type="text"
              value={newKey}
              onChange={(event) => {
                setNewKey(event.target.value)
                setErrors((prev) => deleteKey(prev, "category"))
              }}
              placeholder="enter key"
              className={classnames(formStyles.input, styles.categoryKeyInput, {
                [formStyles.inputError]: errors.category,
              })}
              {...aria.props("category", errors.category)}
            />
            {errors.category && (
              <InputError id={aria.id("category")} error={errors.category[0]} />
            )}
          </div>
          <div className={formStyles.formGroup}>
            <label htmlFor="new-category-name" className={formStyles.label}>
              category name
              <span className={formStyles.asterisk}>*</span>
            </label>
            <input
              id="new-category-name"
              type="text"
              value={newTitle}
              onChange={(event) => {
                setNewTitle(event.target.value)
                setErrors((prev) => deleteKey(prev, "cat_title"))
              }}
              placeholder="enter category"
              className={classnames(
                formStyles.input,
                styles.categoryTitleInput,
                { [formStyles.inputError]: errors.cat_title }
              )}
              {...aria.props("cat_title", errors.cat_title)}
            />
            {errors.cat_title && (
              <InputError
                id={aria.id("cat_title")}
                error={errors.cat_title[0]}
              />
            )}
          </div>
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
          {isAdding ? "adding…" : "add new category"}
        </button>
      </div>

      {categoryToDelete && (
        <ConfirmModal
          heading="delete category?"
          confirmLabel={deletingKey ? "deleting…" : "delete category"}
          busy={deletingKey !== null}
          onConfirm={confirmDelete}
          onCancel={() => setCategoryToDelete(null)}
        >
          this will permanently remove the “{categoryToDelete.cat_title}”
          category
        </ConfirmModal>
      )}
    </section>
  )
}

export default LinkCategoriesManager
