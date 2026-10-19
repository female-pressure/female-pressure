"use client"

import classnames from "classnames"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import CustomSelect from "@/components/form/CustomSelect"
import InputError, {
  fieldAria,
  invalidAria,
} from "@/components/form/InputError"
import WebLinkField from "@/components/form/WebLinkField"
import formStyles from "@/components/form/Form.module.scss"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import InfoBubble from "@/components/shared/InfoBubble"
import { deleteKey } from "@/lib/object"
import { linkSchema } from "@/lib/validation/schemas"
import type FormError from "@/interfaces/FormError"
import styles from "./EditLinkForm.module.scss"
import type { AdminLink, LinkKey } from "@/db/models/linksModel"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"
import { responseError } from "@/lib/http"

export type Category = {
  category: string
  cat_title: string
}

type LinkFormState = {
  link_name: string
  link: string
  category: string
  language: string
}

type Props = {
  linkToEdit: AdminLink | null
  categories: Category[]
  onCancelEdit: () => void
  onSaved: (saved: LinkKey) => void
  mediaDomains: MediaDomain[]
}

const emptyForm = (): LinkFormState => ({
  link_name: "",
  link: "",
  category: "",
  language: "en",
})

const itemToForm = (item: AdminLink): LinkFormState => ({
  link_name: item.link_name,
  link: item.link,
  category: item.category,
  language: item.language,
})

const EditLinkForm = ({
  linkToEdit,
  categories,
  onCancelEdit,
  onSaved,
  mediaDomains,
}: Props) => {
  const router = useRouter()
  const [form, setForm] = useState<LinkFormState>(emptyForm)
  const { flash, clearFlash, showSuccess, showError } = useFlash()
  const [isSaving, setIsSaving] = useState(false)
  const [errors, setErrors] = useState<FormError>({})
  const aria = fieldAria("link-form")

  useEffect(() => {
    if (!linkToEdit) {
      return
    }
    setForm(itemToForm(linkToEdit))
    setErrors({})
    clearFlash()
  }, [linkToEdit])

  const updateForm = (patch: Partial<LinkFormState>) => {
    setForm((current) => ({ ...current, ...patch }))
  }

  const clearError = (field: string) =>
    setErrors((prev) => deleteKey(prev, field))

  const resetForm = () => {
    setForm(emptyForm())
    setErrors({})
    clearFlash()
  }

  const categoryOptions = categories.map((category) => ({
    value: category.category,
    label: category.cat_title,
  }))

  const handleSave = async () => {
    clearFlash()

    const parsed = linkSchema.safeParse({
      link_name: form.link_name,
      link: form.link,
      category: form.category,
      language: form.language,
    })
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten((i) => i.message).fieldErrors
      setErrors(fieldErrors)
      // the language field is too narrow for a message underneath
      if (fieldErrors.language) {
        showError(fieldErrors.language[0])
      }
      return
    }
    setErrors({})
    const item = parsed.data

    setIsSaving(true)
    try {
      const body = linkToEdit
        ? {
            original: {
              category: linkToEdit.category,
              link_name: linkToEdit.link_name,
              version: linkToEdit.version,
            },
            item,
          }
        : item

      const response = await fetch("/api/admin/links", {
        method: linkToEdit ? "PUT" : "POST",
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
        } else {
          showError(responseError(response, data, "failed to save link"))
        }
        return
      }

      showSuccess(linkToEdit ? "link updated" : "link saved")
      setForm(emptyForm())
      onSaved({ category: item.category, link_name: item.link_name })
      router.refresh()
    } catch (saveError) {
      showError(
        saveError instanceof Error ? saveError.message : "failed to save link"
      )
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className={styles.formWrapper}>
      <h2>{linkToEdit ? "edit existing link" : "add a new link"}</h2>

      <Flash flash={flash} onClear={clearFlash} />

      <div className={formStyles.formGroup}>
        <label htmlFor="link_name" className={formStyles.label}>
          link text
          <span className={formStyles.asterisk}>*</span>
        </label>
        <input
          id="link_name"
          type="text"
          placeholder="enter name of linked website"
          value={form.link_name}
          onChange={(event) => {
            updateForm({ link_name: event.target.value })
            clearError("link_name")
          }}
          className={classnames(formStyles.input, styles.wideInput, {
            [formStyles.inputError]: errors.link_name,
          })}
          {...aria.props("link_name", errors.link_name)}
        />
        {errors.link_name && (
          <InputError id={aria.id("link_name")} error={errors.link_name[0]} />
        )}
      </div>

      <div className={formStyles.formGroup}>
        <label htmlFor="link_link" className={formStyles.label}>
          link
          <span className={formStyles.asterisk}>*</span>
        </label>
        <div className={styles.linkField}>
          <WebLinkField
            id="link_link"
            value={form.link}
            onChange={(link) => {
              updateForm({ link })
              clearError("link")
            }}
            mediaDomains={mediaDomains}
            placeholder="add a web link"
            error={errors.link?.[0]}
            errorId={aria.id("link")}
          />
        </div>
      </div>

      <div className={styles.fieldRow}>
        <div className={classnames(formStyles.formGroup, styles.categoryField)}>
          <div className={formStyles.labelGroup}>
            <span id={aria.labelId("category")} className={formStyles.label}>
              category
              <span className={formStyles.asterisk}>*</span>
            </span>
            <InfoBubble>
              categories are added, edited and deleted under edit catalogs →
              link categories [superadmin].
            </InfoBubble>
          </div>
          <CustomSelect
            options={categoryOptions}
            selected={form.category || null}
            onChange={(value) => {
              updateForm({ category: value ?? "" })
              clearError("category")
            }}
            placeholder="select category"
            searchable
            searchPlaceholder="type to search categories"
            optionListMaxHeight={500}
            error={!!errors.category}
            errorId={aria.id("category")}
            labelId={aria.labelId("category")}
          />
          {errors.category && (
            <InputError id={aria.id("category")} error={errors.category[0]} />
          )}
        </div>

        <div className={classnames(formStyles.formGroup, styles.languageField)}>
          <div className={formStyles.labelGroup}>
            <label htmlFor="link_language" className={formStyles.label}>
              language
              <span className={formStyles.asterisk}>*</span>
            </label>
            <InfoBubble>
              2-letter language code, e.g. en [english], de [german], es
              [spanish], fr [french].
              <br />
              <br />
              for a multilingual link, combine codes with a slash, e.g. en/de.
              <br />
              <br />
              see this{" "}
              <a
                className={styles.tooltipLink}
                href="https://gist.github.com/jrnk/8eb57b065ea0b098d571"
                target="_blank"
                rel="noopener noreferrer"
              >
                list of iso2 codes
              </a>{" "}
              for further languages.
            </InfoBubble>
          </div>
          <input
            id="link_language"
            type="text"
            value={form.language}
            onChange={(event) => {
              updateForm({ language: event.target.value })
              clearError("language")
            }}
            placeholder="en"
            className={classnames(formStyles.input, styles.languageInput, {
              [formStyles.inputError]: errors.language,
            })}
            {...invalidAria(!!errors.language)}
          />
        </div>
      </div>

      <button
        type="button"
        className={formStyles.submitButton}
        onClick={handleSave}
        disabled={isSaving}
      >
        {isSaving ? "saving…" : linkToEdit ? "save changes" : "add new link"}
      </button>
      {linkToEdit && (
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

export default EditLinkForm
