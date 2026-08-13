"use client"

import classnames from "classnames"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import CustomSelect from "@/components/form/CustomSelect"
import WebLinkGroupField from "@/components/form/WebLinkGroupField"
import formStyles from "@/components/form/Form.module.scss"
import FlashMessage from "@/components/shared/FlashMessage"
import styles from "./EditPressReviewForm.module.scss"

export type Country = {
  iso2: string
  name: string
}

export type PressItem = {
  date: Date
  journal: string
  article: string
  art_link: string | null
  iso2: string | null
  author: string | null
}

type PressKey = {
  date: string
  journal: string
  article: string
}

type WebLink = { url: string; service: string | null }

type PressFormState = {
  date: string
  journal: string
  iso2: string
  article: string
  artLinks: WebLink[]
  author: string
}

type Props = {
  itemToEdit: PressItem | null
  countries: Country[]
  onCancelEdit: () => void
  onSaved: (saved: PressKey) => void
}

const pad = (value: number) => String(value).padStart(2, "0")

// local-time formatting keeps the day/month consistent with how the public
// press page reads the date (getFullYear / getMonth), avoiding any UTC shift.
const toDateStr = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

// full yyyy-mm-dd is entered and stored (like the events date field); the list
// and public page display it as yyyy/mm.
const isValidDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false
  }
  const [year, month, day] = value.split("-").map(Number)
  const parsed = new Date(Date.UTC(year, month - 1, day))
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  )
}

const emptyForm = (): PressFormState => ({
  date: "",
  journal: "",
  iso2: "",
  article: "",
  artLinks: [],
  author: "",
})

const itemToForm = (item: PressItem): PressFormState => ({
  date: toDateStr(item.date),
  journal: item.journal,
  iso2: item.iso2 ?? "",
  article: item.article,
  artLinks: item.art_link ? [{ url: item.art_link, service: null }] : [],
  author: item.author ?? "",
})

const EditPressReviewForm = ({
  itemToEdit,
  countries,
  onCancelEdit,
  onSaved,
}: Props) => {
  const router = useRouter()
  const [form, setForm] = useState<PressFormState>(emptyForm)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (!itemToEdit) {
      return
    }
    setForm(itemToForm(itemToEdit))
    setError(null)
    setSuccess(null)
  }, [itemToEdit])

  const updateForm = (patch: Partial<PressFormState>) => {
    setForm((current) => ({ ...current, ...patch }))
  }

  const resetForm = () => {
    setForm(emptyForm())
    setError(null)
  }

  const countryOptions = countries.map((country) => ({
    value: country.iso2,
    label: `${country.iso2} ${country.name.toLowerCase()}`,
  }))

  const handleSave = async () => {
    setError(null)
    setSuccess(null)

    const date = form.date.trim()
    const journal = form.journal.trim()
    const article = form.article.trim()

    if (!isValidDate(date)) {
      setError("please enter a valid date as yyyy-mm-dd")
      return
    }
    if (!journal) {
      setError("please enter the medium / journal")
      return
    }
    if (!article) {
      setError("please enter the article or broadcast title")
      return
    }

    const item = {
      date,
      journal,
      article,
      art_link: form.artLinks[0]?.url ?? null,
      iso2: form.iso2 || null,
      author: form.author.trim() || null,
    }

    setIsSaving(true)
    try {
      const body = itemToEdit
        ? {
            original: {
              date: toDateStr(itemToEdit.date),
              journal: itemToEdit.journal,
              article: itemToEdit.article,
            },
            item,
          }
        : item

      const response = await fetch("/api/admin/press-review", {
        method: itemToEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        setError(data.error ?? "failed to save press item")
        return
      }

      setSuccess(itemToEdit ? "press item updated" : "press item saved")
      setForm(emptyForm())
      onSaved({ date: item.date, journal, article })
      router.refresh()
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "failed to save press item"
      )
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className={styles.formWrapper}>
      <h2>{itemToEdit ? "edit press item" : "add a new press item"}</h2>

      <FlashMessage
        isVisible={success !== null}
        variant="success"
        callback={() => setSuccess(null)}
      >
        {success ?? ""}
      </FlashMessage>
      <FlashMessage
        isVisible={error !== null}
        variant="error"
        callback={() => setError(null)}
      >
        {error ?? ""}
      </FlashMessage>

      <div className={formStyles.formGroup}>
        <label htmlFor="press_date" className={formStyles.label}>
          date
          <span className={formStyles.asterisk}>*</span>
        </label>
        <input
          id="press_date"
          type="text"
          value={form.date}
          onChange={(event) => updateForm({ date: event.target.value })}
          placeholder="yyyy-mm-dd"
          autoComplete="off"
          className={classnames(formStyles.input, styles.dateInput)}
        />
      </div>

      <div className={styles.mediumCountryRow}>
        <div className={formStyles.formGroup}>
          <label htmlFor="press_journal" className={formStyles.label}>
            medium / journal
            <span className={formStyles.asterisk}>*</span>
          </label>
          <input
            id="press_journal"
            type="text"
            value={form.journal}
            onChange={(event) => updateForm({ journal: event.target.value })}
            className={classnames(formStyles.input, styles.wideInput)}
          />
        </div>

        <div className={formStyles.formGroup}>
          <span className={formStyles.label}>country iso code</span>
          <CustomSelect
            options={countryOptions}
            selected={form.iso2 || null}
            onChange={(value) => updateForm({ iso2: value ?? "" })}
            placeholder="select country"
            searchable
            searchPlaceholder="type to search countries"
          />
        </div>
      </div>

      <div className={formStyles.formGroup}>
        <label htmlFor="press_article" className={formStyles.label}>
          article / broadcast title
          <span className={formStyles.asterisk}>*</span>
        </label>
        <input
          id="press_article"
          type="text"
          value={form.article}
          onChange={(event) => updateForm({ article: event.target.value })}
          className={classnames(formStyles.input, styles.wideInput)}
        />
      </div>

      <div className={formStyles.formGroup}>
        <span className={formStyles.label}>article link</span>
        <div className={styles.linkField}>
          <WebLinkGroupField
            links={form.artLinks}
            setLinks={(artLinks) => updateForm({ artLinks })}
            maxFields={1}
            placeholder="add a web link"
            sortable={false}
          />
        </div>
      </div>

      <div className={formStyles.formGroup}>
        <label htmlFor="press_author" className={formStyles.label}>
          author(s)
        </label>
        <input
          id="press_author"
          type="text"
          value={form.author}
          onChange={(event) => updateForm({ author: event.target.value })}
          className={classnames(formStyles.input, styles.wideInput)}
        />
      </div>

      <button
        type="button"
        className={formStyles.submitButton}
        onClick={handleSave}
        disabled={isSaving}
      >
        {isSaving
          ? "saving…"
          : itemToEdit
            ? "save changes"
            : "add new press item"}
      </button>
      {itemToEdit && (
        <button
          type="button"
          className={classnames(
            formStyles.submitButton,
            formStyles.warning,
            formStyles.noTopMargin
          )}
          onClick={() => {
            resetForm()
            onCancelEdit()
          }}
          disabled={isSaving}
        >
          discard edits
        </button>
      )}
    </div>
  )
}

export default EditPressReviewForm
