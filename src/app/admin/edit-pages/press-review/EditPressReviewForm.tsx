"use client"

import classnames from "classnames"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import CustomSelect from "@/components/form/CustomSelect"
import InputError, { fieldAria } from "@/components/form/InputError"
import WebLinkField from "@/components/form/WebLinkField"
import formStyles from "@/components/form/Form.module.scss"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import type PressReview from "@/interfaces/models/pressReview"
import type { Country } from "@/db/models/geoModel"
import { deleteKey } from "@/lib/object"
import { pressReviewSchema } from "@/lib/validation/schemas"
import type FormError from "@/interfaces/FormError"

import styles from "./EditPressReviewForm.module.scss"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"
import { responseError } from "@/lib/http"

type PressKey = {
  date: string
  journal: string
  article: string
}

type PressFormState = {
  date: string
  journal: string
  iso2: string
  article: string
  artLink: string
  author: string
}

type Props = {
  itemToEdit: PressReview | null
  countries: Country[]
  onCancelEdit: () => void
  onSaved: (saved: PressKey) => void
  mediaDomains: MediaDomain[]
}

const emptyForm = (): PressFormState => ({
  date: "",
  journal: "",
  iso2: "",
  article: "",
  artLink: "",
  author: "",
})

const itemToForm = (item: PressReview): PressFormState => ({
  date: item.date,
  journal: item.journal,
  iso2: item.iso2 ?? "",
  article: item.article,
  artLink: item.art_link ?? "",
  author: item.author ?? "",
})

const EditPressReviewForm = ({
  itemToEdit,
  countries,
  onCancelEdit,
  onSaved,
  mediaDomains,
}: Props) => {
  const router = useRouter()
  const [form, setForm] = useState<PressFormState>(emptyForm)
  const { flash, clearFlash, showSuccess, showError } = useFlash()
  const [isSaving, setIsSaving] = useState(false)
  const [errors, setErrors] = useState<FormError>({})
  const aria = fieldAria("press-form")

  useEffect(() => {
    if (!itemToEdit) {
      return
    }
    setForm(itemToForm(itemToEdit))
    setErrors({})
    clearFlash()
  }, [itemToEdit])

  const updateForm = (patch: Partial<PressFormState>) => {
    setForm((current) => ({ ...current, ...patch }))
  }

  const clearError = (field: string) =>
    setErrors((prev) => deleteKey(prev, field))

  const resetForm = () => {
    setForm(emptyForm())
    setErrors({})
    clearFlash()
  }

  const countryOptions = countries.map((country) => ({
    value: country.iso2,
    label: `${country.iso2} ${country.name.toLowerCase()}`,
  }))

  const handleSave = async () => {
    clearFlash()

    const parsed = pressReviewSchema.safeParse({
      date: form.date,
      journal: form.journal,
      article: form.article,
      art_link: form.artLink,
      iso2: form.iso2,
      author: form.author,
    })
    if (!parsed.success) {
      setErrors(parsed.error.flatten((i) => i.message).fieldErrors)
      return
    }
    setErrors({})
    const item = parsed.data

    setIsSaving(true)
    try {
      const body = itemToEdit
        ? {
            original: {
              date: itemToEdit.date,
              journal: itemToEdit.journal,
              article: itemToEdit.article,
              version: itemToEdit.version,
            },
            item,
          }
        : item

      const response = await fetch("/api/admin/press-review", {
        method: itemToEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      const data = (await response.json()) as {
        error?: string
        errors?: FormError
      }
      if (!response.ok) {
        if (data.errors) {
          setErrors(data.errors)
        }
        if (
          !data.errors ||
          Object.values(data.errors).every((messages) => !messages.length)
        ) {
          showError(responseError(response, data, "failed to save press item"))
        }
        return
      }

      showSuccess(itemToEdit ? "press item updated" : "press item saved")
      setForm(emptyForm())
      onSaved({ date: item.date, journal: item.journal, article: item.article })
      router.refresh()
    } catch (saveError) {
      showError(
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

      <Flash flash={flash} onClear={clearFlash} />

      <div className={formStyles.formGroup}>
        <label htmlFor="press_date" className={formStyles.label}>
          date
          <span className={formStyles.asterisk}>*</span>
        </label>
        <input
          id="press_date"
          type="text"
          value={form.date}
          onChange={(event) => {
            updateForm({ date: event.target.value })
            clearError("date")
          }}
          placeholder="yyyy-mm-dd"
          autoComplete="off"
          className={classnames(formStyles.input, styles.dateInput, {
            [formStyles.inputError]: errors.date,
          })}
          {...aria.props("date", errors.date)}
        />
        {errors.date && (
          <InputError id={aria.id("date")} error={errors.date.slice(0, 1)} />
        )}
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
            onChange={(event) => {
              updateForm({ journal: event.target.value })
              clearError("journal")
            }}
            placeholder="enter name of medium"
            className={classnames(formStyles.input, styles.wideInput, {
              [formStyles.inputError]: errors.journal,
            })}
            {...aria.props("journal", errors.journal)}
          />
          {errors.journal && (
            <InputError
              id={aria.id("journal")}
              error={errors.journal.slice(0, 1)}
            />
          )}
        </div>

        <div className={formStyles.formGroup}>
          <span id={aria.labelId("iso2")} className={formStyles.label}>
            country iso code
          </span>
          <CustomSelect
            options={countryOptions}
            selected={form.iso2 || null}
            onChange={(value) => updateForm({ iso2: value ?? "" })}
            placeholder="select country"
            searchable
            searchPlaceholder="type to search countries"
            labelId={aria.labelId("iso2")}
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
          onChange={(event) => {
            updateForm({ article: event.target.value })
            clearError("article")
          }}
          placeholder="enter title of the piece"
          className={classnames(formStyles.input, styles.wideInput, {
            [formStyles.inputError]: errors.article,
          })}
          {...aria.props("article", errors.article)}
        />
        {errors.article && (
          <InputError
            id={aria.id("article")}
            error={errors.article.slice(0, 1)}
          />
        )}
      </div>

      <div className={formStyles.formGroup}>
        <label htmlFor="press_art_link" className={formStyles.label}>
          article link
        </label>
        <div className={styles.linkField}>
          <WebLinkField
            id="press_art_link"
            value={form.artLink}
            onChange={(artLink) => {
              updateForm({ artLink })
              clearError("art_link")
            }}
            mediaDomains={mediaDomains}
            placeholder="add a web link"
            error={errors.art_link?.[0]}
            errorId={aria.id("art_link")}
          />
        </div>
      </div>

      <div className={formStyles.formGroup}>
        <label htmlFor="press_author" className={formStyles.label}>
          author[s]
        </label>
        <input
          id="press_author"
          type="text"
          value={form.author}
          onChange={(event) => {
            updateForm({ author: event.target.value })
            clearError("author")
          }}
          placeholder="enter author / interviewer / creator"
          className={classnames(formStyles.input, styles.wideInput, {
            [formStyles.inputError]: errors.author,
          })}
          {...aria.props("author", errors.author)}
        />
        {errors.author && (
          <InputError
            id={aria.id("author")}
            error={errors.author.slice(0, 1)}
          />
        )}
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
