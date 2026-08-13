"use client"

import classnames from "classnames"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import CustomSelect from "@/components/form/CustomSelect"
import WebLinkGroupField from "@/components/form/WebLinkGroupField"
import formStyles from "@/components/form/Form.module.scss"
import FlashMessage from "@/components/shared/FlashMessage"
import InfoBubble from "@/components/shared/InfoBubble"
import styles from "./EditLinkForm.module.scss"

export type Category = {
  category: string
  cat_title: string
}

export type LinkItem = {
  category: string
  cat_title: string
  link_name: string
  link: string
  language: string
}

type LinkKey = {
  category: string
  link_name: string
}

type WebLink = { url: string; service: string | null }

type LinkFormState = {
  link_name: string
  linkLinks: WebLink[]
  category: string
  language: string
}

type Props = {
  linkToEdit: LinkItem | null
  categories: Category[]
  onCancelEdit: () => void
  onSaved: (saved: LinkKey) => void
}

const emptyForm = (): LinkFormState => ({
  link_name: "",
  linkLinks: [],
  category: "",
  language: "en",
})

const itemToForm = (item: LinkItem): LinkFormState => ({
  link_name: item.link_name,
  linkLinks: item.link ? [{ url: item.link, service: null }] : [],
  category: item.category,
  language: item.language,
})

const EditLinkForm = ({
  linkToEdit,
  categories,
  onCancelEdit,
  onSaved,
}: Props) => {
  const router = useRouter()
  const [form, setForm] = useState<LinkFormState>(emptyForm)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (!linkToEdit) {
      return
    }
    setForm(itemToForm(linkToEdit))
    setError(null)
    setSuccess(null)
  }, [linkToEdit])

  const updateForm = (patch: Partial<LinkFormState>) => {
    setForm((current) => ({ ...current, ...patch }))
  }

  const resetForm = () => {
    setForm(emptyForm())
    setError(null)
  }

  const categoryOptions = categories.map((category) => ({
    value: category.category,
    label: category.cat_title,
  }))

  const handleSave = async () => {
    setError(null)
    setSuccess(null)

    const linkName = form.link_name.trim()
    const link = form.linkLinks[0]?.url ?? ""
    const language = form.language.trim()

    if (!linkName) {
      setError("please enter the link title")
      return
    }
    if (!form.category) {
      setError("please choose a category")
      return
    }
    if (!link) {
      setError("please add the web link")
      return
    }
    if (!language) {
      setError("please enter a language code")
      return
    }

    const item = {
      category: form.category,
      link_name: linkName,
      link,
      language,
    }

    setIsSaving(true)
    try {
      const body = linkToEdit
        ? {
            original: {
              category: linkToEdit.category,
              link_name: linkToEdit.link_name,
            },
            item,
          }
        : item

      const response = await fetch("/api/admin/links", {
        method: linkToEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        setError(data.error ?? "failed to save link")
        return
      }

      setSuccess(linkToEdit ? "link updated" : "link saved")
      setForm(emptyForm())
      onSaved({ category: item.category, link_name: linkName })
      router.refresh()
    } catch (saveError) {
      setError(
        saveError instanceof Error ? saveError.message : "failed to save link"
      )
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className={styles.formWrapper}>
      <h2>{linkToEdit ? "edit existing link" : "add a new link"}</h2>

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
        <label htmlFor="link_name" className={formStyles.label}>
          link title
          <span className={formStyles.asterisk}>*</span>
        </label>
        <input
          id="link_name"
          type="text"
          value={form.link_name}
          onChange={(event) => updateForm({ link_name: event.target.value })}
          className={classnames(formStyles.input, styles.wideInput)}
        />
      </div>

      <div className={formStyles.formGroup}>
        <span className={formStyles.label}>
          link
          <span className={formStyles.asterisk}>*</span>
        </span>
        <div className={styles.linkField}>
          <WebLinkGroupField
            links={form.linkLinks}
            setLinks={(linkLinks) => updateForm({ linkLinks })}
            maxFields={1}
            placeholder="add a web link"
            sortable={false}
          />
        </div>
      </div>

      <div className={styles.fieldRow}>
        <div className={classnames(formStyles.formGroup, styles.categoryField)}>
          <div className={formStyles.labelGroup}>
            <span className={formStyles.label}>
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
            onChange={(value) => updateForm({ category: value ?? "" })}
            placeholder="select category"
            searchable
            searchPlaceholder="type to search categories"
            optionListMaxHeight={500}
          />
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
            onChange={(event) => updateForm({ language: event.target.value })}
            placeholder="en"
            className={classnames(formStyles.input, styles.languageInput)}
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
