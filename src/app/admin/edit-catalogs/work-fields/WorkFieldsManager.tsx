"use client"

import classnames from "classnames"
import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import CustomSelect from "@/components/form/CustomSelect"
import SearchInput from "@/components/search/SearchInput"
import formStyles from "@/components/form/Form.module.scss"
import Flash from "@/components/shared/Flash"
import ConfirmModal from "@/components/shared/ConfirmModal"
import { useFlash } from "@/hooks/useFlash"
import styles from "@/styles/catalog-editor.module.scss"

type WorkField = {
  name: string
  member_count: number
}

type WorkFieldCategory = {
  name: string
  field_count: number
  member_count: number
  fields: WorkField[]
}

type Props = {
  categories: WorkFieldCategory[]
}

// pending delete: we keep the kind so the modal can word itself correctly
type DeleteTarget = {
  name: string
  kind: "category" | "field"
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
  const [isAddingCategory, setIsAddingCategory] = useState(false)

  const {
    flash,
    clearFlash,
    showSuccess,
    deleteSuccess,
    showError,
    errorMessage,
  } = useFlash()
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
    successMessage: string
  ) => {
    clearFlash()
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
        showError(data.error ?? "failed to update work field")
        return
      }
      showSuccess(successMessage)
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
    const nextName = (names[originalName] ?? "").trim()
    const nextParent = parents[originalName] ?? currentParent
    if (!nextName) {
      showError("a work field name can't be empty")
      return
    }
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
      "work field updated"
    )
  }

  const handleSaveCategory = (originalName: string) => {
    const nextName = (names[originalName] ?? "").trim()
    if (!nextName) {
      showError("a category name can't be empty")
      return
    }
    if (nextName === originalName) {
      return
    }
    saveEntry(
      originalName,
      { name: originalName, newName: nextName },
      "category updated"
    )
  }

  const handleAddField = async () => {
    const name = newField.trim()
    clearFlash()
    clearFlash()
    if (!name) {
      showError("please enter a work field name")
      return
    }
    if (!newFieldParent) {
      showError("please choose a category")
      return
    }
    setIsAddingField(true)
    try {
      const response = await fetch("/api/admin/work-fields", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "field", name, parent: newFieldParent }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        showError(data.error ?? "failed to add work field")
        return
      }
      showSuccess("work field added")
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
    const name = newCategory.trim()
    clearFlash()
    clearFlash()
    if (!name) {
      showError("please enter a category name")
      return
    }
    setIsAddingCategory(true)
    try {
      const response = await fetch("/api/admin/work-fields", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "category", name }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        showError(data.error ?? "failed to add category")
        return
      }
      showSuccess("category added")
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
    const { name, kind } = entryToDelete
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
        showError(data.error ?? "failed to delete work field")
        return
      }
      deleteSuccess(
        kind === "category" ? "category deleted" : "work field deleted"
      )
      setEntryToDelete(null)
      router.refresh()
    } catch (deleteError) {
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

      {/* TODO: remove this warning before going into production, once the
          legacy migration is finished. renaming a category is safe here,
          unlike on the edit music genres page, because a work field category
          is never a target of the migration's name mapping */}
      <p className={styles.warning}>
        until the legacy migration is finished, do not rename a work field!
        adding new ones, moving a work field to another category and renaming
        categories are okay.
      </p>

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
                  onChange={(event) => setNewField(event.target.value)}
                  placeholder="enter work field"
                  className={classnames(formStyles.input, styles.nameInput)}
                />
              </div>
              <div className={styles.addField}>
                <span className={formStyles.label}>
                  category<span className={formStyles.asterisk}>*</span>
                </span>
                <CustomSelect
                  options={categoryOptions}
                  selected={newFieldParent || null}
                  onChange={(value) => setNewFieldParent(value ?? "")}
                  placeholder="select category"
                  searchable
                  searchPlaceholder="type to search categories"
                  optionListMaxHeight={500}
                />
              </div>
            </div>
            <button
              type="button"
              className={formStyles.submitButton}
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
                                onChange={(event) =>
                                  setNames((prev) => ({
                                    ...prev,
                                    [field.name]: event.target.value,
                                  }))
                                }
                                className={classnames(
                                  formStyles.input,
                                  styles.nameInput
                                )}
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
                <div key={category.name} className={styles.categoryRow}>
                  <input
                    type="text"
                    value={categoryValue}
                    onChange={(event) =>
                      setNames((prev) => ({
                        ...prev,
                        [category.name]: event.target.value,
                      }))
                    }
                    className={classnames(formStyles.input, styles.nameInput)}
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
                  onChange={(event) => setNewCategory(event.target.value)}
                  placeholder="enter work field category"
                  className={classnames(formStyles.input, styles.nameInput)}
                />
              </div>
            </div>
            <button
              type="button"
              className={formStyles.submitButton}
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
          error={errorMessage}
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
