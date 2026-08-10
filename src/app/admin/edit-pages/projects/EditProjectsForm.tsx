"use client"

import classnames from "classnames"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"

import formStyles from "@/components/form/Form.module.scss"
import FlashMessage from "@/components/shared/FlashMessage"
import AnimatedEye from "@/components/shared/AnimatedEye"
import InfoBubble from "@/components/shared/InfoBubble"
import CharacterCounter from "@/components/form/CharacterCounter"
import { buildAssetUrl } from "@/lib/app"
import { ANIMATED_EYE_IMAGES } from "@/lib/projectImages"
import styles from "./EditProjectsForm.module.scss"

const DESCRIPTION_MAX = 130

export type ProjectItem = {
  year_from: number
  year_to: number | null
  year: string
  project: string
  img: string
  link: string | null
  description: string
  current: boolean | null
}

export type ProjectKey = {
  year_from: number
  project: string
}

type Props = {
  projectToEdit: ProjectItem | null
  onCancelEdit: () => void
  onSaved: (saved: ProjectKey) => void
}

type ProjectFormState = {
  year_from: string
  year_to: string
  project: string
  link: string
  description: string
  current: boolean
}

const emptyForm = (): ProjectFormState => ({
  year_from: "",
  year_to: "",
  project: "",
  link: "",
  description: "",
  current: false,
})

const itemToForm = (item: ProjectItem): ProjectFormState => ({
  year_from: String(item.year_from),
  year_to: item.year_to === null ? "" : String(item.year_to),
  project: item.project,
  link: item.link ?? "",
  description: item.description,
  current: item.current === true,
})

const logoUrl = (img: string) => buildAssetUrl(`images/project-logos/${img}`)

const EditProjectsForm = ({ projectToEdit, onCancelEdit, onSaved }: Props) => {
  const router = useRouter()
  const [form, setForm] = useState<ProjectFormState>(emptyForm)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!projectToEdit) {
      return
    }
    setForm(itemToForm(projectToEdit))
    setImageFile(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
    setError(null)
    setSuccess(null)
  }, [projectToEdit])

  // preview the freshly-picked file; revoke the object url when it changes/unmounts
  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl(null)
      return
    }
    const url = URL.createObjectURL(imageFile)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [imageFile])

  const updateForm = (patch: Partial<ProjectFormState>) => {
    setForm((current) => ({ ...current, ...patch }))
  }

  const clearFileInput = () => {
    setImageFile(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const resetForm = () => {
    setForm(emptyForm())
    clearFileInput()
    setError(null)
  }

  const handleSave = async () => {
    setError(null)
    setSuccess(null)

    const yearFromText = form.year_from.trim()
    const yearFrom = Number(yearFromText)
    if (yearFromText === "" || !Number.isInteger(yearFrom)) {
      setError("please enter a start year")
      return
    }
    const yearToText = form.year_to.trim()
    const yearTo = yearToText === "" ? null : Number(yearToText)
    if (yearTo !== null && !Number.isInteger(yearTo)) {
      setError("the end year must be a number")
      return
    }
    if (yearTo !== null && yearTo < yearFrom) {
      setError("the end year can't be before the start year")
      return
    }
    const project = form.project.trim()
    if (!project) {
      setError("please enter the project name")
      return
    }
    const description = form.description.trim()
    if (!description) {
      setError("please enter a description")
      return
    }
    if (!projectToEdit && !imageFile) {
      setError("please choose an image for the project")
      return
    }

    const body = new FormData()
    body.set("year_from", String(yearFrom))
    body.set("year_to", yearTo === null ? "" : String(yearTo))
    body.set("project", project)
    body.set("link", form.link.trim())
    body.set("description", description)
    body.set("current", form.current ? "true" : "false")
    if (imageFile) {
      body.set("image", imageFile)
    }
    if (projectToEdit) {
      body.set("original_year_from", String(projectToEdit.year_from))
      body.set("original_project", projectToEdit.project)
      // keep the existing image when no new file is chosen
      body.set("img", projectToEdit.img)
    }

    setIsSaving(true)
    try {
      // no explicit Content-Type: the browser sets multipart/form-data + boundary
      const response = await fetch("/api/admin/projects", {
        method: projectToEdit ? "PUT" : "POST",
        body,
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        setError(data.error ?? "failed to save project")
        return
      }
      setSuccess(projectToEdit ? "project updated" : "project saved")
      setForm(emptyForm())
      clearFileInput()
      onSaved({ year_from: yearFrom, project })
      router.refresh()
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "failed to save project"
      )
    } finally {
      setIsSaving(false)
    }
  }

  const existingImg = projectToEdit?.img ?? null
  const existingIsAnimatedEye =
    existingImg === ANIMATED_EYE_IMAGES.factsDots ||
    existingImg === ANIMATED_EYE_IMAGES.diversityDots

  return (
    <div className={styles.formWrapper}>
      <h2>{projectToEdit ? "edit project" : "add a new project"}</h2>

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

      <div className={styles.firstRow}>
        <div className={classnames(formStyles.formGroup, styles.nameField)}>
          <div className={formStyles.labelGroup}>
            <label htmlFor="project_name" className={formStyles.label}>
              project name
              <span className={formStyles.asterisk}>*</span>
            </label>
            <InfoBubble>
              keep it short — it shows on a card. about 20 characters, like
              “perspectives festival” or “refuge radio show”.
            </InfoBubble>
          </div>
          <input
            id="project_name"
            type="text"
            value={form.project}
            onChange={(event) => updateForm({ project: event.target.value })}
            placeholder="add a short project name"
            className={classnames(formStyles.input, styles.nameInput)}
          />
        </div>
        <div className={formStyles.formGroup}>
          <label htmlFor="project_year_from" className={formStyles.label}>
            start year
            <span className={formStyles.asterisk}>*</span>
          </label>
          <input
            id="project_year_from"
            type="text"
            inputMode="numeric"
            value={form.year_from}
            onChange={(event) => updateForm({ year_from: event.target.value })}
            placeholder="yyyy"
            autoComplete="off"
            className={classnames(formStyles.input, styles.yearInput)}
          />
        </div>
        <div className={formStyles.formGroup}>
          <div className={formStyles.labelGroup}>
            <label htmlFor="project_year_to" className={formStyles.label}>
              end year
            </label>
            <InfoBubble>
              leave empty if the project is still ongoing. for a one-time
              project, set the end year to the same as the start year.
            </InfoBubble>
          </div>
          <input
            id="project_year_to"
            type="text"
            inputMode="numeric"
            value={form.year_to}
            onChange={(event) => updateForm({ year_to: event.target.value })}
            placeholder="yyyy"
            autoComplete="off"
            className={classnames(formStyles.input, styles.yearInput)}
          />
        </div>
      </div>

      <div className={formStyles.formGroup}>
        <div className={formStyles.labelGroup}>
          <label htmlFor="project_link" className={formStyles.label}>
            link
          </label>
          <InfoBubble>
            internal [/projects/…] or external [https://…]
          </InfoBubble>
        </div>
        <input
          id="project_link"
          type="text"
          value={form.link}
          onChange={(event) => updateForm({ link: event.target.value })}
          placeholder="add a link"
          className={classnames(formStyles.input, styles.wideInput)}
        />
      </div>

      <div className={formStyles.formGroup}>
        <div className={formStyles.labelGroup}>
          <label htmlFor="project_description" className={formStyles.label}>
            description
            <span className={formStyles.asterisk}>*</span>
          </label>
          <InfoBubble>
            descriptions have to fit on a card, so keep them short: about 20
            words / 130 characters maximum.
          </InfoBubble>
        </div>
        <textarea
          id="project_description"
          value={form.description}
          onChange={(event) => updateForm({ description: event.target.value })}
          rows={3}
          placeholder="add a description [about 20 words]…"
          className={classnames(
            formStyles.textarea,
            styles.wideInput,
            styles.descriptionInput
          )}
        />
        <CharacterCounter
          currentLength={form.description.length}
          maxLength={DESCRIPTION_MAX}
          countdown
        />
      </div>

      <div className={formStyles.formGroup}>
        <div className={formStyles.checkBoxWrapper}>
          <input
            id="project_current"
            type="checkbox"
            checked={form.current}
            onChange={(event) => updateForm({ current: event.target.checked })}
          />
          <label
            htmlFor="project_current"
            className={classnames(formStyles.labelRight, styles.currentLabel)}
          >
            project is current
          </label>
        </div>
      </div>

      <div className={formStyles.formGroup}>
        <span className={formStyles.label}>
          image
          {!projectToEdit && <span className={formStyles.asterisk}>*</span>}
        </span>
        <div className={styles.browseRow}>
          <label className={styles.browseButton}>
            browse
            <input
              ref={fileInputRef}
              type="file"
              accept=".svg,.png,.jpg,.jpeg,.webp,.gif,image/svg+xml,image/png,image/jpeg,image/webp,image/gif"
              onChange={(event) =>
                setImageFile(event.target.files?.[0] ?? null)
              }
              className={styles.hiddenFileInput}
            />
          </label>
          {imageFile && (
            <span className={styles.fileName}>{imageFile.name}</span>
          )}
        </div>
        {(previewUrl || existingImg) && (
          <div className={styles.preview}>
            {previewUrl ? (
              <Image
                src={previewUrl}
                alt="project logo preview"
                width={100}
                height={100}
                unoptimized
                className={styles.previewImage}
              />
            ) : existingImg === ANIMATED_EYE_IMAGES.factsDots ? (
              <AnimatedEye className={styles.previewImage} />
            ) : existingImg === ANIMATED_EYE_IMAGES.diversityDots ? (
              <AnimatedEye mirrored className={styles.previewImage} />
            ) : (
              <Image
                src={logoUrl(existingImg as string)}
                alt="project logo preview"
                width={100}
                height={100}
                unoptimized
                className={styles.previewImage}
              />
            )}
            <span className={styles.previewNote}>
              {previewUrl
                ? "new image to upload"
                : existingIsAnimatedEye
                  ? "current: animated eyes (no image file)"
                  : `current image: ${existingImg}`}
            </span>
          </div>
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
          : projectToEdit
            ? "save changes"
            : "add new project"}
      </button>
      {projectToEdit && (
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

export default EditProjectsForm
