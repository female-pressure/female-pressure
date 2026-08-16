"use client"

import classnames from "classnames"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import formStyles from "@/components/form/Form.module.scss"
import Flash from "@/components/shared/Flash"
import ConfirmModal from "@/components/shared/ConfirmModal"
import InfoBubble from "@/components/shared/InfoBubble"
import { useFlash } from "@/hooks/useFlash"
import styles from "./LinkCategories.module.scss"

type CategoryWithCount = {
  category: string
  cat_title: string
  link_count: number
}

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
  const [savingKey, setSavingKey] = useState<string | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const [deletingKey, setDeletingKey] = useState<string | null>(null)
  const [categoryToDelete, setCategoryToDelete] =
    useState<CategoryWithCount | null>(null)
  const {
    flash,
    clearFlash,
    showSuccess,
    deleteSuccess,
    showError,
    errorMessage,
  } = useFlash()

  useEffect(() => {
    setTitles(titlesFromProps(categories))
  }, [categories])

  const originalTitle = (category: string) =>
    categories.find((c) => c.category === category)?.cat_title ?? ""

  const handleSaveTitle = async (category: string) => {
    const catTitle = (titles[category] ?? "").trim()
    clearFlash()
    clearFlash()
    if (!catTitle) {
      showError("a category title can't be empty")
      return
    }

    setSavingKey(category)
    try {
      const response = await fetch("/api/admin/link-categories", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, cat_title: catTitle }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        showError(data.error ?? "failed to update category")
        return
      }
      showSuccess("category updated")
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
    const category = newKey.trim()
    const catTitle = newTitle.trim()
    clearFlash()
    clearFlash()
    if (!category) {
      showError("please enter a category key")
      return
    }
    if (/\s/.test(category)) {
      showError("the key can't contain spaces, use a hyphen instead")
      return
    }
    if (!catTitle) {
      showError("please enter a category title")
      return
    }

    setIsAdding(true)
    try {
      const response = await fetch("/api/admin/link-categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, cat_title: catTitle }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        showError(data.error ?? "failed to add category")
        return
      }
      showSuccess("category added")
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
    const category = categoryToDelete.category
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
        showError(data.error ?? "failed to delete category")
        return
      }
      deleteSuccess("category deleted")
      setCategoryToDelete(null)
      router.refresh()
    } catch (deleteError) {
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
                onChange={(event) =>
                  setTitles((prev) => ({
                    ...prev,
                    [category.category]: event.target.value,
                  }))
                }
                className={classnames(
                  formStyles.input,
                  styles.categoryTitleInput
                )}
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
              onChange={(event) => setNewKey(event.target.value)}
              placeholder="enter key"
              className={classnames(formStyles.input, styles.categoryKeyInput)}
            />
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
              onChange={(event) => setNewTitle(event.target.value)}
              placeholder="enter category"
              className={classnames(
                formStyles.input,
                styles.categoryTitleInput
              )}
            />
          </div>
        </div>
        <button
          type="button"
          className={formStyles.submitButton}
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
          error={errorMessage}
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
