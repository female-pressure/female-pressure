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
  musicGenreSchema,
} from "@/lib/validation/schemas"
import type FormError from "@/interfaces/FormError"
import { useFlash } from "@/hooks/useFlash"
import {
  useUndoLastChange,
  type UndoableChange,
} from "@/hooks/useUndoLastChange"
import styles from "@/styles/catalog-editor.module.scss"
import genreStyles from "./MusicGenres.module.scss"
import type { MusicGenreCategory } from "@/db/models/fieldsGenresModel"
import { responseError } from "@/lib/http"

type Props = {
  categories: MusicGenreCategory[]
}

// pending delete: the kind so the modal can word itself correctly, and for a
// genre its category, so undoing the delete can put it back where it was
type DeleteTarget = {
  name: string
  kind: "category" | "genre"
  parent?: string
}

const memberCountLabel = (count: number) =>
  count === 0 ? "no members" : `${count} member${count === 1 ? "" : "s"}`

const totalMemberCountLabel = (count: number) =>
  count === 0 ? "no members" : `${count} member${count === 1 ? "" : "s"} total`

const genreCountLabel = (count: number) =>
  count === 0
    ? "no music genres"
    : `${count} music genre${count === 1 ? "" : "s"}`

// name inputs are keyed by each entry's original name; parent selects (genres
// only) likewise, seeded with the genre's current category
const namesFromProps = (
  categories: MusicGenreCategory[]
): Record<string, string> => {
  const map: Record<string, string> = {}
  categories.forEach((category) => {
    map[category.name] = category.name
    category.genres.forEach((genre) => {
      map[genre.name] = genre.name
    })
  })
  return map
}

const parentsFromProps = (
  categories: MusicGenreCategory[]
): Record<string, string> => {
  const map: Record<string, string> = {}
  categories.forEach((category) => {
    category.genres.forEach((genre) => {
      map[genre.name] = category.name
    })
  })
  return map
}

const MusicGenresManager = ({ categories }: Props) => {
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

  const [newGenre, setNewGenre] = useState("")
  const [newGenreParent, setNewGenreParent] = useState("")
  const [isAddingGenre, setIsAddingGenre] = useState(false)

  const [newCategory, setNewCategory] = useState("")
  const [genreErrors, setGenreErrors] = useState<FormError>({})
  const [categoryErrors, setCategoryErrors] = useState<FormError>({})
  const [refusedRows, setRefusedRows] = useState<Record<string, boolean>>({})
  const refuseRow = (name: string, message: string) => {
    setRefusedRows((prev) => ({ ...prev, [name]: true }))
    showError(message)
  }
  const addGenreAria = fieldAria("add-music-genre")
  const addCategoryAria = fieldAria("add-music-genre-category")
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
  } = useUndoLastChange<{ tab: "genres" | "categories" }>({
    endpoint: "/api/admin/music-genres",
    errorMessage: "failed to undo the last change",
    onError: showError,
    onUndone: (change) => {
      showSuccess(change.undoneMessage)
      router.refresh()
    },
  })
  const [activeTab, setActiveTab] = useState<"genres" | "categories">("genres")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    setNames(namesFromProps(categories))
    setParents(parentsFromProps(categories))
    setNewGenreParent((current) =>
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
  // a genre by its own name or by its category name
  const searchTermNormalized = searchTerm.trim().toLowerCase()

  const inScopeCategories = categories.filter(
    (category) =>
      selectedCategory === null || category.name === selectedCategory
  )

  const visibleCategories =
    searchTermNormalized === ""
      ? inScopeCategories.map((category) => ({
          category,
          genres: category.genres,
        }))
      : inScopeCategories
          .map((category) => {
            const categoryMatches = category.name
              .toLowerCase()
              .includes(searchTermNormalized)
            const genres = categoryMatches
              ? category.genres
              : category.genres.filter((genre) =>
                  genre.name.toLowerCase().includes(searchTermNormalized)
                )
            return { category, genres }
          })
          .filter(({ genres }) => genres.length > 0)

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

  const scopeGenreCount = inScopeCategories.reduce(
    (sum, category) => sum + category.genres.length,
    0
  )
  const visibleGenreCount = visibleCategories.reduce(
    (sum, { genres }) => sum + genres.length,
    0
  )

  // over the genre list: members who picked the category itself, a direct count
  // like the rows underneath. ?genre= hits them exactly
  const categoryDirectCounts = (category: MusicGenreCategory) => (
    <span className={genreStyles.categoryCounts}>
      {genreCountLabel(category.genre_count)} ·{" "}
      {category.member_count === 0 ? (
        memberCountLabel(category.member_count)
      ) : (
        <Link
          className={styles.memberLink}
          href={{
            pathname: "/admin/admin-members",
            query: { genre: category.name },
          }}
        >
          {memberCountLabel(category.member_count)}
        </Link>
      )}
    </span>
  )

  // on the categories tab the family is the meaningful number: every genre of
  // it plus the category itself. ?genrecategory= filters the members page on
  // the family and shows the tag as [techno]
  const categoryFamilyCounts = (category: MusicGenreCategory) => (
    <span className={genreStyles.categoryCounts}>
      {genreCountLabel(category.genre_count)} ·{" "}
      {category.family_member_count === 0 ? (
        totalMemberCountLabel(category.family_member_count)
      ) : (
        <Link
          className={styles.memberLink}
          href={{
            pathname: "/admin/admin-members",
            query: { genrecategory: category.name },
          }}
        >
          {totalMemberCountLabel(category.family_member_count)}
        </Link>
      )}
    </span>
  )

  // TODO: remove this warning before going into production, once the legacy
  // migration is finished
  const renameWarning = (
    <p className={styles.warning}>
      until the legacy migration is finished, do not rename a music genre or a
      category! adding new ones and moving a genre to another category are okay.
    </p>
  )

  const saveEntry = async (
    originalName: string,
    body: { name: string; newName?: string; newParent?: string },
    successMessage: string,
    undoChange: UndoableChange<{ tab: "genres" | "categories" }>
  ) => {
    clearFlash()
    setSavingKey(originalName)
    try {
      const response = await fetch("/api/admin/music-genres", {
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
            responseError(response, data, "failed to update music genre")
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
          : "failed to update music genre"
      )
    } finally {
      setSavingKey(null)
    }
  }

  const handleSaveGenre = (originalName: string, currentParent: string) => {
    const parsedName = musicGenreSchema.shape.name.safeParse(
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
      "music genre updated",
      {
        // the label names the action just taken, and what it was done to
        label:
          renamed && moved
            ? `undo rename music genre “${originalName}” to “${nextName}” and move it to “${nextParent}”`
            : renamed
              ? `undo rename music genre “${originalName}” to “${nextName}”`
              : `undo move music genre “${nextName}” to “${nextParent}”`,
        undoneMessage:
          renamed && moved
            ? `“${originalName}” renamed back and moved back to “${currentParent}”`
            : renamed
              ? `renamed back to “${originalName}”`
              : `“${nextName}” moved back to “${currentParent}”`,
        // the row was listed under its old category while it was edited, so
        // that is where the undo belongs — also for a move
        anchor: currentParent,
        meta: { tab: "genres" },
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

  const handleAddGenre = async () => {
    clearFlash()
    const parsed = musicGenreSchema.safeParse({
      name: newGenre,
      parent: newGenreParent,
    })
    if (!parsed.success) {
      setGenreErrors(parsed.error.flatten((i) => i.message).fieldErrors)
      return
    }
    setGenreErrors({})
    const { name } = parsed.data
    setIsAddingGenre(true)
    try {
      const response = await fetch("/api/admin/music-genres", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "genre", ...parsed.data }),
      })
      const data = (await response.json()) as {
        error?: string
        errors?: FormError
      }
      if (!response.ok) {
        if (data.errors) {
          setGenreErrors(data.errors)
        } else {
          showError(responseError(response, data, "failed to add music genre"))
        }
        return
      }
      showSuccess("music genre added")
      // the genre lands in its own category, which may be elsewhere, while the
      // add form is at the top — so the undo stays there
      rememberUndo({
        label: `undo add music genre “${name}”`,
        undoneMessage: `“${name}” removed again`,
        meta: { tab: "genres" },
        method: "DELETE",
        body: { name },
      })
      setNewGenre("")
      router.refresh()
    } catch (addError) {
      showError(
        addError instanceof Error
          ? addError.message
          : "failed to add music genre"
      )
    } finally {
      setIsAddingGenre(false)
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
      const response = await fetch("/api/admin/music-genres", {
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
      const response = await fetch("/api/admin/music-genres", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        setEntryToDelete(null)
        showError(responseError(response, data, "failed to delete music genre"))
        return
      }
      deleteSuccess(
        kind === "category" ? "category deleted" : "music genre deleted"
      )
      rememberUndo({
        label:
          kind === "category"
            ? `undo delete category “${name}”`
            : `undo delete music genre “${name}”`,
        undoneMessage: `“${name}” restored`,
        // a deleted genre goes back to the category it came from; a deleted
        // category has no group left, so its undo stays at the top
        anchor: parent,
        meta: { tab: kind === "category" ? "categories" : "genres" },
        method: "POST",
        body:
          kind === "category"
            ? { kind: "category", name }
            : { kind: "genre", name, parent },
      })
      setEntryToDelete(null)
      router.refresh()
    } catch (deleteError) {
      setEntryToDelete(null)
      showError(
        deleteError instanceof Error
          ? deleteError.message
          : "failed to delete music genre"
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
            activeTab === "genres" && styles.tabButtonActive
          )}
          onClick={() => setActiveTab("genres")}
        >
          music genres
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

      {renameWarning}

      {renderUndo()}

      {activeTab === "genres" && (
        <>
          <section className={styles.addSection}>
            <h2>add a music genre</h2>
            <div className={styles.addRow}>
              <div className={styles.addField}>
                <label htmlFor="new-music-genre" className={formStyles.label}>
                  music genre name<span className={formStyles.asterisk}>*</span>
                </label>
                <input
                  id="new-music-genre"
                  type="text"
                  value={newGenre}
                  onChange={(event) => {
                    setNewGenre(event.target.value)
                    setGenreErrors((prev) => deleteKey(prev, "name"))
                  }}
                  placeholder="enter music genre"
                  className={classnames(formStyles.input, styles.nameInput, {
                    [formStyles.inputError]: genreErrors.name,
                  })}
                  {...addGenreAria.props("name", genreErrors.name)}
                />
                {genreErrors.name && (
                  <InputError
                    id={addGenreAria.id("name")}
                    error={genreErrors.name[0]}
                  />
                )}
              </div>
              <div className={styles.addField}>
                <span className={formStyles.label}>
                  category<span className={formStyles.asterisk}>*</span>
                </span>
                <CustomSelect
                  options={categoryOptions}
                  selected={newGenreParent || null}
                  onChange={(value) => {
                    setNewGenreParent(value ?? "")
                    setGenreErrors((prev) => deleteKey(prev, "parent"))
                  }}
                  placeholder="select category"
                  searchable
                  searchPlaceholder="type to search categories"
                  optionListMaxHeight={500}
                  error={!!genreErrors.parent}
                  errorId={addGenreAria.id("parent")}
                />
                {genreErrors.parent && (
                  <InputError
                    id={addGenreAria.id("parent")}
                    error={genreErrors.parent[0]}
                  />
                )}
              </div>
            </div>
            <button
              type="button"
              className={classnames(formStyles.submitButton, styles.addButton)}
              onClick={handleAddGenre}
              disabled={isAddingGenre || categories.length === 0}
            >
              {isAddingGenre ? "adding…" : "add new music genre"}
            </button>
          </section>

          <section className={styles.editSection}>
            <h2>existing music genres</h2>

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
                  placeholder="search music genres by name or category…"
                  value={searchTerm}
                  onChange={setSearchTerm}
                />
              </div>
              {searchTerm.trim() !== "" && (
                <div className={styles.searchCount}>
                  showing {visibleGenreCount} of {scopeGenreCount}
                </div>
              )}
            </div>

            <div className={styles.catalog}>
              {visibleCategories.length === 0 ? (
                <div className={styles.emptyRow}>no matching music genres…</div>
              ) : (
                visibleCategories.map(({ category, genres }) => (
                  <div key={category.name} className={styles.categoryGroup}>
                    {renderUndo(category.name)}
                    <div className={styles.categoryHeader}>
                      <h3>{category.name}</h3>
                      {categoryDirectCounts(category)}
                    </div>

                    <div className={styles.fieldList}>
                      {genres.length === 0 ? (
                        <div className={styles.emptyRow}>
                          no music genres yet…
                        </div>
                      ) : (
                        genres.map((genre) => {
                          const genreValue = names[genre.name] ?? ""
                          const genreParent =
                            parents[genre.name] ?? category.name
                          const genreDirty =
                            (genreValue.trim() !== "" &&
                              genreValue.trim() !== genre.name) ||
                            genreParent !== category.name
                          const genreDeletable = genre.member_count === 0
                          return (
                            <div key={genre.name} className={styles.fieldRow}>
                              <input
                                type="text"
                                value={genreValue}
                                onChange={(event) => {
                                  setNames((prev) => ({
                                    ...prev,
                                    [genre.name]: event.target.value,
                                  }))
                                  setRefusedRows((prev) =>
                                    deleteKey(prev, genre.name)
                                  )
                                }}
                                className={classnames(
                                  formStyles.input,
                                  styles.nameInput,
                                  {
                                    [formStyles.inputError]:
                                      refusedRows[genre.name],
                                  }
                                )}
                                {...invalidAria(refusedRows[genre.name])}
                              />
                              <CustomSelect
                                options={categoryOptions}
                                selected={genreParent}
                                onChange={(value) =>
                                  setParents((prev) => ({
                                    ...prev,
                                    [genre.name]: value ?? category.name,
                                  }))
                                }
                                searchable
                                searchPlaceholder="type to search categories"
                                optionListMaxHeight={500}
                              />
                              <span className={styles.count}>
                                {genre.member_count === 0 ? (
                                  memberCountLabel(genre.member_count)
                                ) : (
                                  <Link
                                    className={styles.memberLink}
                                    href={{
                                      pathname: "/admin/admin-members",
                                      query: { genre: genre.name },
                                    }}
                                  >
                                    {memberCountLabel(genre.member_count)}
                                  </Link>
                                )}
                              </span>
                              <button
                                type="button"
                                className={styles.save}
                                onClick={() =>
                                  handleSaveGenre(genre.name, category.name)
                                }
                                disabled={
                                  !genreDirty || savingKey === genre.name
                                }
                              >
                                {savingKey === genre.name ? "saving…" : "save"}
                              </button>
                              <button
                                type="button"
                                className={styles.delete}
                                onClick={() =>
                                  setEntryToDelete({
                                    name: genre.name,
                                    kind: "genre",
                                    parent: category.name,
                                  })
                                }
                                disabled={
                                  !genreDeletable || deletingKey === genre.name
                                }
                                title={
                                  genreDeletable
                                    ? undefined
                                    : "this music genre is still used by members, it can't be deleted"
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
          <h2>music genre categories</h2>
          <div className={styles.categoryList}>
            {categories.map((category) => {
              const categoryValue = names[category.name] ?? ""
              const categoryDirty =
                categoryValue.trim() !== "" &&
                categoryValue.trim() !== category.name
              const hasGenres = category.genre_count > 0
              const hasMembers = category.member_count > 0
              const categoryDeletable = !hasGenres && !hasMembers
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
                          hasGenres
                            ? "this category still has music genres, move or delete them first"
                            : hasMembers
                              ? "this category is still selected by members, it can't be deleted"
                              : undefined
                        }
                      >
                        delete
                      </button>
                    </span>
                    {categoryFamilyCounts(category)}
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
                  placeholder="enter music genre category"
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
              : "delete music genre?"
          }
          confirmLabel={
            deletingKey
              ? "deleting…"
              : entryToDelete.kind === "category"
                ? "delete category"
                : "delete music genre"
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

export default MusicGenresManager
