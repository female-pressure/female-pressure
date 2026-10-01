"use client"

import classnames from "classnames"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import CustomSelect from "@/components/form/CustomSelect"
import SearchInput from "@/components/search/SearchInput"
import formStyles from "@/components/form/Form.module.scss"
import InputError, {
  fieldAria,
  invalidAria,
} from "@/components/form/InputError"
import Flash from "@/components/shared/Flash"
import ConfirmModal from "@/components/shared/ConfirmModal"
import { deleteKey } from "@/lib/object"
import { scrollToRef } from "@/lib/scroll"
import {
  catalogCategorySchema,
  workFieldSchema,
} from "@/lib/validation/schemas"
import type FormError from "@/interfaces/FormError"
import { useFlash } from "@/hooks/useFlash"
import {
  useUndoLastChange,
  type UndoableChange,
} from "@/hooks/useUndoLastChange"
import styles from "@/styles/catalog-editor.module.scss"
import type { WorkFieldCategory } from "@/db/models/fieldsGenresModel"
import { responseError } from "@/lib/http"

type Props = {
  categories: WorkFieldCategory[]
}

// pending delete: the kind so the modal can word itself correctly, and for a
// field its category, so undoing the delete can put it back where it was
type DeleteTarget = {
  name: string
  kind: "category" | "field"
  parent?: string
}

const memberCountLabel = (count: number) =>
  count === 0 ? "no members" : `${count} member${count === 1 ? "" : "s"}`

const fieldCountLabel = (count: number) =>
  count === 0
    ? "no work fields"
    : `${count} work field${count === 1 ? "" : "s"}`

// name inputs are keyed by each entry's original name; parent selects (fields
// only) likewise, seeded with the field's current category
const namesFromProps = (
  categories: WorkFieldCategory[]
): Record<string, string> => {
  const map: Record<string, string> = {}
  categories.forEach((category) => {
    map[category.name] = category.name
    category.fields.forEach((field) => {
      map[field.name] = field.name
    })
  })
  return map
}

const parentsFromProps = (
  categories: WorkFieldCategory[]
): Record<string, string> => {
  const map: Record<string, string> = {}
  categories.forEach((category) => {
    category.fields.forEach((field) => {
      map[field.name] = category.name
    })
  })
  return map
}

const WorkFieldsManager = ({ categories }: Props) => {
  const router = useRouter()
  const [names, setNames] = useState<Record<string, string>>(() =>
    namesFromProps(categories)
  )
  const [parents, setParents] = useState<Record<string, string>>(() =>
    parentsFromProps(categories)
  )
  const [savingKey, setSavingKey] = useState<string | null>(null)
  const [deletingKey, setDeletingKey] = useState<string | null>(null)
  const [entryToDelete, setEntryToDelete] = useState<DeleteTarget | null>(null)

  const [newField, setNewField] = useState("")
  const [newFieldParent, setNewFieldParent] = useState("")
  const [isAddingField, setIsAddingField] = useState(false)

  const [newCategory, setNewCategory] = useState("")
  const [fieldErrors, setFieldErrors] = useState<FormError>({})
  const [categoryErrors, setCategoryErrors] = useState<FormError>({})
  const [refusedRows, setRefusedRows] = useState<Record<string, boolean>>({})
  const refuseRow = (name: string, message: string) => {
    setRefusedRows((prev) => ({ ...prev, [name]: true }))
    showError(message)
  }
  const addFieldAria = fieldAria("add-work-field")
  const addCategoryAria = fieldAria("add-work-field-category")
  const [isAddingCategory, setIsAddingCategory] = useState(false)

  const { flash, clearFlash, showSuccess, deleteSuccess, showError } =
    useFlash()

  const undoRowRef = useRef<HTMLDivElement>(null)

  const {
    lastChange: undoable,
    remember: rememberUndo,
    clearUndo,
    undo,
    isUndoing,
  } = useUndoLastChange<{ tab: "fields" | "categories" }>({
    endpoint: "/api/admin/work-fields",
    errorMessage: "failed to undo the last change",
    onError: showError,
    onUndone: (change) => {
      showSuccess(change.undoneMessage)
      router.refresh()
    },
  })
  const [activeTab, setActiveTab] = useState<"fields" | "categories">("fields")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    setNames(namesFromProps(categories))
    setParents(parentsFromProps(categories))
    setNewFieldParent((current) =>
      current === "" || categories.some((category) => category.name === current)
        ? current
        : ""
    )
  }, [categories])

  // keep a valid category selected (or "all") as the data changes
  useEffect(() => {
    if (
      selectedCategory !== null &&
      !categories.some((category) => category.name === selectedCategory)
    ) {
      setSelectedCategory(null)
    }
  }, [categories, selectedCategory])

  const categoryOptions = categories.map((category) => ({
    value: category.name,
    label: category.name,
  }))

  // pills narrow to one category, then the search narrows within it — matching
  // a field by its own name or by its category name
  const searchTermNormalized = searchTerm.trim().toLowerCase()

  const inScopeCategories = categories.filter(
    (category) =>
      selectedCategory === null || category.name === selectedCategory
  )

  const visibleCategories =
    searchTermNormalized === ""
      ? inScopeCategories.map((category) => ({
          category,
          fields: category.fields,
        }))
      : inScopeCategories
          .map((category) => {
            const categoryMatches = category.name
              .toLowerCase()
              .includes(searchTermNormalized)
            const fields = categoryMatches
              ? category.fields
              : category.fields.filter((field) =>
                  field.name.toLowerCase().includes(searchTermNormalized)
                )
            return { category, fields }
          })
          .filter(({ fields }) => fields.length > 0)

  // the undo belongs to the tab the change was made on and shows only there.
  // within that tab it sits above the category it happened in, or at the top
  // when that category is not on screen
  const undoBelongsToTab = undoable?.meta?.tab === activeTab
  const anchorOnScreen =
    undoBelongsToTab &&
    undoable?.anchor !== undefined &&
    visibleCategories.some(({ category }) => category.name === undoable.anchor)

  // bring the undo into view once it is on screen: a delete jumps the page to
  // the top, and an edit deep in the list leaves the undo below the fold
  useEffect(() => {
    if (undoable && undoBelongsToTab) {
      scrollToRef(undoRowRef, "center")
    }
  }, [undoable, undoBelongsToTab])

  const renderUndo = (forAnchor?: string) => {
    if (!undoable || !undoBelongsToTab) {
      return null
    }
    const belongsHere = anchorOnScreen
      ? undoable.anchor === forAnchor
      : forAnchor === undefined
    if (!belongsHere) {
      return null
    }
    return (
      <div className={styles.undoRow} ref={undoRowRef}>
        <button
          type="button"
          className={styles.undo}
          onClick={undo}
          disabled={isUndoing || savingKey !== null || deletingKey !== null}
        >
          {undoable.label}
        </button>
      </div>
    )
  }

  const scopeFieldCount = inScopeCategories.reduce(
    (sum, category) => sum + category.fields.length,
    0
  )
  const visibleFieldCount = visibleCategories.reduce(
    (sum, { fields }) => sum + fields.length,
    0
  )

  const saveEntry = async (
    originalName: string,
    body: { name: string; newName?: string; newParent?: string },
    successMessage: string,
    undoChange: UndoableChange<{ tab: "fields" | "categories" }>
  ) => {
    clearFlash()
    setSavingKey(originalName)
    try {
      const response = await fetch("/api/admin/work-fields", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        if (response.status === 409 && data.error) {
          refuseRow(originalName, data.error)
        } else {
          showError(
            responseError(response, data, "failed to update work field")
          )
        }
        return
      }
      showSuccess(successMessage)
      rememberUndo(undoChange)
      router.refresh()
    } catch (updateError) {
      showError(
        updateError instanceof Error
          ? updateError.message
          : "failed to update work field"
      )
    } finally {
      setSavingKey(null)
    }
  }

  const handleSaveField = (originalName: string, currentParent: string) => {
    const parsedName = workFieldSchema.shape.name.safeParse(
      names[originalName] ?? ""
    )
    if (!parsedName.success) {
      refuseRow(originalName, parsedName.error.issues[0].message)
      return
    }
    const nextName = parsedName.data
    const nextParent = parents[originalName] ?? currentParent
    const renamed = nextName !== originalName
    const moved = nextParent !== currentParent
    if (!renamed && !moved) {
      return
    }
    saveEntry(
      originalName,
      {
        name: originalName,
        newName: renamed ? nextName : undefined,
        newParent: moved ? nextParent : undefined,
      },
      "work field updated",
      {
        // the label names the action just taken, and what it was done to
        label:
          renamed && moved
            ? `undo rename work field “${originalName}” to “${nextName}” and move it to “${nextParent}”`
            : renamed
              ? `undo rename work field “${originalName}” to “${nextName}”`
              : `undo move work field “${nextName}” to “${nextParent}”`,
        undoneMessage:
          renamed && moved
            ? `“${originalName}” renamed back and moved back to “${currentParent}”`
            : renamed
              ? `renamed back to “${originalName}”`
              : `“${nextName}” moved back to “${currentParent}”`,
        // the row was listed under its old category while it was edited, so
        // that is where the undo belongs — also for a move
        anchor: currentParent,
        meta: { tab: "fields" },
        method: "PUT",
        body: {
          name: nextName,
          newName: renamed ? originalName : undefined,
          newParent: moved ? currentParent : undefined,
        },
      }
    )
  }

  const handleSaveCategory = (originalName: string) => {
    const parsedName = catalogCategorySchema.shape.name.safeParse(
      names[originalName] ?? ""
    )
    if (!parsedName.success) {
      refuseRow(originalName, parsedName.error.issues[0].message)
      return
    }
    const nextName = parsedName.data
    if (nextName === originalName) {
      return
    }
    saveEntry(
      originalName,
      { name: originalName, newName: nextName },
      "category updated",
      {
        label: `undo rename category “${originalName}” to “${nextName}”`,
        undoneMessage: `renamed back to “${originalName}”`,
        // no anchor: a renamed category's undo belongs above the heading, with
        // the other whole-page actions, not tucked against its own row
        meta: { tab: "categories" },
        method: "PUT",
        body: { name: nextName, newName: originalName },
      }
    )
  }

  const handleAddField = async () => {
    clearFlash()
    const parsed = workFieldSchema.safeParse({
      name: newField,
      parent: newFieldParent,
    })
    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten((i) => i.message).fieldErrors)
      return
    }
    setFieldErrors({})
    const { name } = parsed.data
    setIsAddingField(true)
    try {
      const response = await fetch("/api/admin/work-fields", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "field", ...parsed.data }),
      })
      const data = (await response.json()) as {
        error?: string
        errors?: FormError
      }
      if (!response.ok) {
        if (data.errors) {
          setFieldErrors(data.errors)
        } else {
          showError(responseError(response, data, "failed to add work field"))
        }
        return
      }
      showSuccess("work field added")
      // the field lands in its own category, which may be elsewhere, while the
      // add form is at the top — so the undo stays there
      rememberUndo({
        label: `undo add work field “${name}”`,
        undoneMessage: `“${name}” removed again`,
        meta: { tab: "fields" },
        method: "DELETE",
        body: { name },
      })
      setNewField("")
      router.refresh()
    } catch (addError) {
      showError(
        addError instanceof Error
          ? addError.message
          : "failed to add work field"
      )
    } finally {
      setIsAddingField(false)
    }
  }

  const handleAddCategory = async () => {
    clearFlash()
    const parsed = catalogCategorySchema.safeParse({ name: newCategory })
    if (!parsed.success) {
      setCategoryErrors(parsed.error.flatten((i) => i.message).fieldErrors)
      return
    }
    setCategoryErrors({})
    setIsAddingCategory(true)
    try {
      const response = await fetch("/api/admin/work-fields", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "category", ...parsed.data }),
      })
      const data = (await response.json()) as {
        error?: string
        errors?: FormError
      }
      if (!response.ok) {
        if (data.errors) {
          setCategoryErrors(data.errors)
        } else {
          showError(responseError(response, data, "failed to add category"))
        }
        return
      }
      showSuccess("category added")
      // no undo: the new category is right there in the categories tab, empty
      // and deletable. clearing keeps the row from offering an older action
      clearUndo()
      setNewCategory("")
      router.refresh()
    } catch (addError) {
      showError(
        addError instanceof Error ? addError.message : "failed to add category"
      )
    } finally {
      setIsAddingCategory(false)
    }
  }

  const confirmDelete = async () => {
    if (!entryToDelete) {
      return
    }
    const { name, kind, parent } = entryToDelete
    setDeletingKey(name)
    clearFlash()
    try {
      const response = await fetch("/api/admin/work-fields", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        setEntryToDelete(null)
        showError(responseError(response, data, "failed to delete work field"))
        return
      }
      deleteSuccess(
        kind === "category" ? "category deleted" : "work field deleted"
      )
      rememberUndo({
        label:
          kind === "category"
            ? `undo delete category “${name}”`
            : `undo delete work field “${name}”`,
        undoneMessage: `“${name}” restored`,
        // a deleted field goes back to the category it came from; a deleted
        // category has no group left, so its undo stays at the top
        anchor: parent,
        meta: { tab: kind === "category" ? "categories" : "fields" },
        method: "POST",
        body:
          kind === "category"
            ? { kind: "category", name }
            : { kind: "field", name, parent },
      })
      setEntryToDelete(null)
      router.refresh()
    } catch (deleteError) {
      setEntryToDelete(null)
      showError(
        deleteError instanceof Error
          ? deleteError.message
          : "failed to delete work field"
      )
    } finally {
      setDeletingKey(null)
    }
  }

  return (
    <>
      <Flash flash={flash} onClear={clearFlash} />

      <div className={styles.tabToggle}>
        <button
          type="button"
          className={classnames(
            styles.tabButton,
            activeTab === "fields" && styles.tabButtonActive
          )}
          onClick={() => setActiveTab("fields")}
        >
          work fields
        </button>
        <button
          type="button"
          className={classnames(
            styles.tabButton,
            activeTab === "categories" && styles.tabButtonActive
          )}
          onClick={() => setActiveTab("categories")}
        >
          categories
        </button>
      </div>

      {/* TODO: drop this warning once the legacy migration is finished.
          renaming a work field category is safe, unlike a music genre one:
          it is never a target of the migration's name mapping */}
      <p className={styles.warning}>
        until the legacy migration is finished, do not rename a work field!
        adding new ones, moving a work field to another category and renaming
        categories are okay.
      </p>

      {renderUndo()}

      {activeTab === "fields" && (
        <>
          <section className={styles.addSection}>
            <h2>add a work field</h2>
            <div className={styles.addRow}>
              <div className={styles.addField}>
                <label htmlFor="new-work-field" className={formStyles.label}>
                  work field name<span className={formStyles.asterisk}>*</span>
                </label>
                <input
                  id="new-work-field"
                  type="text"
                  value={newField}
                  onChange={(event) => {
                    setNewField(event.target.value)
                    setFieldErrors((prev) => deleteKey(prev, "name"))
                  }}
                  placeholder="enter work field"
                  className={classnames(formStyles.input, styles.nameInput, {
                    [formStyles.inputError]: fieldErrors.name,
                  })}
                  {...addFieldAria.props("name", fieldErrors.name)}
                />
                {fieldErrors.name && (
                  <InputError
                    id={addFieldAria.id("name")}
                    error={fieldErrors.name[0]}
                  />
                )}
              </div>
              <div className={styles.addField}>
                <span className={formStyles.label}>
                  category<span className={formStyles.asterisk}>*</span>
                </span>
                <CustomSelect
                  options={categoryOptions}
                  selected={newFieldParent || null}
                  onChange={(value) => {
                    setNewFieldParent(value ?? "")
                    setFieldErrors((prev) => deleteKey(prev, "parent"))
                  }}
                  placeholder="select category"
                  searchable
                  searchPlaceholder="type to search categories"
                  optionListMaxHeight={500}
                  error={!!fieldErrors.parent}
                  errorId={addFieldAria.id("parent")}
                />
                {fieldErrors.parent && (
                  <InputError
                    id={addFieldAria.id("parent")}
                    error={fieldErrors.parent[0]}
                  />
                )}
              </div>
            </div>
            <button
              type="button"
              className={classnames(formStyles.submitButton, styles.addButton)}
              onClick={handleAddField}
              disabled={isAddingField || categories.length === 0}
            >
              {isAddingField ? "adding…" : "add new work field"}
            </button>
          </section>

          <section className={styles.editSection}>
            <h2>existing work fields</h2>

            <div className={styles.categoryChips}>
              <button
                type="button"
                className={classnames(
                  styles.categoryChip,
                  selectedCategory === null && styles.categoryChipActive
                )}
                onClick={() => setSelectedCategory(null)}
              >
                all
              </button>
              {categories.map((category) => (
                <button
                  key={category.name}
                  type="button"
                  className={classnames(
                    styles.categoryChip,
                    selectedCategory === category.name &&
                      styles.categoryChipActive
                  )}
                  onClick={() => setSelectedCategory(category.name)}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className={styles.searchRow}>
              <div className={styles.searchControl}>
                <SearchInput
                  type="full-width"
                  placeholder="search work fields by name or category…"
                  value={searchTerm}
                  onChange={setSearchTerm}
                />
              </div>
              {searchTerm.trim() !== "" && (
                <div className={styles.searchCount}>
                  showing {visibleFieldCount} of {scopeFieldCount}
                </div>
              )}
            </div>

            <div className={styles.catalog}>
              {visibleCategories.length === 0 ? (
                <div className={styles.emptyRow}>no matching work fields…</div>
              ) : (
                visibleCategories.map(({ category, fields }) => (
                  <div key={category.name} className={styles.categoryGroup}>
                    {renderUndo(category.name)}
                    <div className={styles.categoryHeader}>
                      <h3>{category.name}</h3>
                      <span className={styles.headerCount}>
                        {fieldCountLabel(category.field_count)} ·{" "}
                        {memberCountLabel(category.member_count)}
                      </span>
                    </div>

                    <div className={styles.fieldList}>
                      {fields.length === 0 ? (
                        <div className={styles.emptyRow}>
                          no work fields yet…
                        </div>
                      ) : (
                        fields.map((field) => {
                          const fieldValue = names[field.name] ?? ""
                          const fieldParent =
                            parents[field.name] ?? category.name
                          const fieldDirty =
                            (fieldValue.trim() !== "" &&
                              fieldValue.trim() !== field.name) ||
                            fieldParent !== category.name
                          const fieldDeletable = field.member_count === 0
                          return (
                            <div key={field.name} className={styles.fieldRow}>
                              <input
                                type="text"
                                value={fieldValue}
                                onChange={(event) => {
                                  setNames((prev) => ({
                                    ...prev,
                                    [field.name]: event.target.value,
                                  }))
                                  setRefusedRows((prev) =>
                                    deleteKey(prev, field.name)
                                  )
                                }}
                                className={classnames(
                                  formStyles.input,
                                  styles.nameInput,
                                  {
                                    [formStyles.inputError]:
                                      refusedRows[field.name],
                                  }
                                )}
                                {...invalidAria(refusedRows[field.name])}
                              />
                              <CustomSelect
                                options={categoryOptions}
                                selected={fieldParent}
                                onChange={(value) =>
                                  setParents((prev) => ({
                                    ...prev,
                                    [field.name]: value ?? category.name,
                                  }))
                                }
                                searchable
                                searchPlaceholder="type to search categories"
                                optionListMaxHeight={500}
                              />
                              <span className={styles.count}>
                                {field.member_count === 0 ? (
                                  memberCountLabel(field.member_count)
                                ) : (
                                  <Link
                                    className={styles.memberLink}
                                    href={{
                                      pathname: "/admin/admin-members",
                                      query: { workfield: field.name },
                                    }}
                                  >
                                    {memberCountLabel(field.member_count)}
                                  </Link>
                                )}
                              </span>
                              <button
                                type="button"
                                className={styles.save}
                                onClick={() =>
                                  handleSaveField(field.name, category.name)
                                }
                                disabled={
                                  !fieldDirty || savingKey === field.name
                                }
                              >
                                {savingKey === field.name ? "saving…" : "save"}
                              </button>
                              <button
                                type="button"
                                className={styles.delete}
                                onClick={() =>
                                  setEntryToDelete({
                                    name: field.name,
                                    kind: "field",
                                    parent: category.name,
                                  })
                                }
                                disabled={
                                  !fieldDeletable || deletingKey === field.name
                                }
                                title={
                                  fieldDeletable
                                    ? undefined
                                    : "this work field is still used by members; it can't be deleted"
                                }
                              >
                                delete
                              </button>
                            </div>
                          )
                        })
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </>
      )}

      {activeTab === "categories" && (
        <section className={styles.editSection}>
          <h2>work field categories</h2>
          <div className={styles.categoryList}>
            {categories.map((category) => {
              const categoryValue = names[category.name] ?? ""
              const categoryDirty =
                categoryValue.trim() !== "" &&
                categoryValue.trim() !== category.name
              const categoryDeletable = category.field_count === 0
              return (
                <div key={category.name}>
                  {renderUndo(category.name)}
                  <div className={styles.categoryRow}>
                    <input
                      type="text"
                      value={categoryValue}
                      onChange={(event) => {
                        setNames((prev) => ({
                          ...prev,
                          [category.name]: event.target.value,
                        }))
                        setRefusedRows((prev) => deleteKey(prev, category.name))
                      }}
                      className={classnames(
                        formStyles.input,
                        styles.nameInput,
                        {
                          [formStyles.inputError]: refusedRows[category.name],
                        }
                      )}
                      {...invalidAria(refusedRows[category.name])}
                    />
                    <span className={styles.categoryActions}>
                      <button
                        type="button"
                        className={styles.save}
                        onClick={() => handleSaveCategory(category.name)}
                        disabled={!categoryDirty || savingKey === category.name}
                      >
                        {savingKey === category.name ? "saving…" : "save"}
                      </button>
                      <button
                        type="button"
                        className={styles.delete}
                        onClick={() =>
                          setEntryToDelete({
                            name: category.name,
                            kind: "category",
                          })
                        }
                        disabled={
                          !categoryDeletable || deletingKey === category.name
                        }
                        title={
                          categoryDeletable
                            ? undefined
                            : "this category still has work fields; move or delete them first"
                        }
                      >
                        delete
                      </button>
                    </span>
                    <span className={styles.count}>
                      {fieldCountLabel(category.field_count)} ·{" "}
                      {memberCountLabel(category.member_count)}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

          <div className={styles.addCategory}>
            <h2>add a category</h2>
            <div className={styles.addCategoryFields}>
              <div className={styles.addField}>
                <label htmlFor="new-category" className={formStyles.label}>
                  category name<span className={formStyles.asterisk}>*</span>
                </label>
                <input
                  id="new-category"
                  type="text"
                  value={newCategory}
                  onChange={(event) => {
                    setNewCategory(event.target.value)
                    setCategoryErrors({})
                  }}
                  placeholder="enter work field category"
                  className={classnames(formStyles.input, styles.nameInput, {
                    [formStyles.inputError]: categoryErrors.name,
                  })}
                  {...addCategoryAria.props("name", categoryErrors.name)}
                />
                {categoryErrors.name && (
                  <InputError
                    id={addCategoryAria.id("name")}
                    error={categoryErrors.name[0]}
                  />
                )}
              </div>
            </div>
            <button
              type="button"
              className={classnames(formStyles.submitButton, styles.addButton)}
              onClick={handleAddCategory}
              disabled={isAddingCategory}
            >
              {isAddingCategory ? "adding…" : "add new category"}
            </button>
          </div>
        </section>
      )}

      {entryToDelete && (
        <ConfirmModal
          heading={
            entryToDelete.kind === "category"
              ? "delete category?"
              : "delete work field?"
          }
          confirmLabel={
            deletingKey
              ? "deleting…"
              : entryToDelete.kind === "category"
                ? "delete category"
                : "delete work field"
          }
          busy={deletingKey !== null}
          onConfirm={confirmDelete}
          onCancel={() => {
            setEntryToDelete(null)
            clearFlash()
          }}
        >
          this will permanently remove “{entryToDelete.name}”
        </ConfirmModal>
      )}
    </>
  )
}

export default WorkFieldsManager
