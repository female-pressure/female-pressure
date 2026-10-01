"use client"

import classnames from "classnames"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"

import formStyles from "@/components/form/Form.module.scss"
import InputError, {
  fieldAria,
  invalidAria,
} from "@/components/form/InputError"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import AnimatedEye from "@/components/shared/AnimatedEye"
import InfoBubble from "@/components/shared/InfoBubble"
import CharacterCounter from "@/components/form/CharacterCounter"
import { buildAssetUrl } from "@/lib/app"
import { ANIMATED_EYE_IMAGES } from "@/lib/projectImages"
import { deleteKey } from "@/lib/object"
import {
  projectDescriptionMaxLength,
  projectSchema,
} from "@/lib/validation/schemas"
import type FormError from "@/interfaces/FormError"
import styles from "./EditProjectsForm.module.scss"
import type { ProjectAdminRow, ProjectKey } from "@/db/models/projectsModel"
import { responseError } from "@/lib/http"

const aria = fieldAria("project")

type Props = {
  projectToEdit: ProjectAdminRow | null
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

const itemToForm = (item: ProjectAdminRow): ProjectFormState => ({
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
  const { flash, clearFlash, showSuccess, showError } = useFlash()
  const [isSaving, setIsSaving] = useState(false)
  const [errors, setErrors] = useState<FormError>({})
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!projectToEdit) {
      return
    }
    setForm(itemToForm(projectToEdit))
    setErrors({})
    setImageFile(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
    clearFlash()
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

  const clearError = (field: string) =>
    setErrors((prev) => deleteKey(prev, field))

  const resetForm = () => {
    setForm(emptyForm())
    setErrors({})
    clearFileInput()
    clearFlash()
  }

  const handleSave = async () => {
    clearFlash()

    const parsed = projectSchema.safeParse(form)
    const imageMissing = !projectToEdit && !imageFile
    if (!parsed.success || imageMissing) {
      const fieldErrors: FormError = parsed.success
        ? {}
        : { ...parsed.error.flatten((i) => i.message).fieldErrors }
      if (imageMissing) {
        fieldErrors.image = ["please choose an image for the project"]
      }
      setErrors(fieldErrors)
      // the year fields are too narrow for a message underneath
      const yearError = fieldErrors.year_from ?? fieldErrors.year_to
      if (yearError) {
        showError(yearError[0])
      }
      return
    }
    setErrors({})
    const { year_from: yearFrom, year_to: yearTo, project } = parsed.data

    const body = new FormData()
    body.set("year_from", String(yearFrom))
    body.set("year_to", yearTo === null ? "" : String(yearTo))
    body.set("project", project)
    body.set("link", parsed.data.link ?? "")
    body.set("description", parsed.data.description)
    body.set("current", form.current ? "true" : "false")
    if (imageFile) {
      body.set("image", imageFile)
    }
    if (projectToEdit) {
      body.set("original_year_from", String(projectToEdit.year_from))
      body.set("original_project", projectToEdit.project)
      body.set("original_version", projectToEdit.version)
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
          showError(responseError(response, data, "failed to save project"))
        }
        return
      }
      showSuccess(projectToEdit ? "project updated" : "project saved")
      setForm(emptyForm())
      clearFileInput()
      onSaved({ year_from: yearFrom, project })
      router.refresh()
    } catch (saveError) {
      showError(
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

      <Flash flash={flash} onClear={clearFlash} />

      <div className={styles.firstRow}>
        <div className={classnames(formStyles.formGroup, styles.nameField)}>
          <div className={formStyles.labelGroup}>
            <label htmlFor="project_name" className={formStyles.label}>
              project name
              <span className={formStyles.asterisk}>*</span>
            </label>
            <InfoBubble>
              keep it short, it shows on a card. about 20 characters, like
              “perspectives festival” or “refuge radio show”.
            </InfoBubble>
          </div>
          <input
            id="project_name"
            type="text"
            value={form.project}
            onChange={(event) => {
              updateForm({ project: event.target.value })
              clearError("project")
            }}
            placeholder="add a short project name"
            className={classnames(formStyles.input, styles.nameInput, {
              [formStyles.inputError]: errors.project,
            })}
            {...aria.props("project", errors.project)}
          />
          {errors.project && (
            <InputError
              id={aria.id("project")}
              error={errors.project.slice(0, 1)}
            />
          )}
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
            onChange={(event) => {
              updateForm({ year_from: event.target.value })
              clearError("year_from")
            }}
            placeholder="yyyy"
            autoComplete="off"
            className={classnames(formStyles.input, styles.yearInput, {
              [formStyles.inputError]: errors.year_from,
            })}
            {...invalidAria(!!errors.year_from)}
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
            onChange={(event) => {
              updateForm({ year_to: event.target.value })
              clearError("year_to")
            }}
            placeholder="yyyy"
            autoComplete="off"
            className={classnames(formStyles.input, styles.yearInput, {
              [formStyles.inputError]: errors.year_to,
            })}
            {...invalidAria(!!errors.year_to)}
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
          onChange={(event) => {
            updateForm({ link: event.target.value })
            clearError("link")
          }}
          placeholder="add a link"
          className={classnames(formStyles.input, styles.wideInput, {
            [formStyles.inputError]: errors.link,
          })}
          {...aria.props("link", errors.link)}
        />
        {errors.link && (
          <InputError id={aria.id("link")} error={errors.link.slice(0, 1)} />
        )}
      </div>

      <div className={formStyles.formGroup}>
        <div className={formStyles.labelGroup}>
          <label htmlFor="project_description" className={formStyles.label}>
            description
            <span className={formStyles.asterisk}>*</span>
          </label>
          <InfoBubble>
            descriptions have to fit on a card, so keep them short: about 20
            words / {projectDescriptionMaxLength} characters maximum.
          </InfoBubble>
        </div>
        <textarea
          id="project_description"
          value={form.description}
          onChange={(event) => {
            updateForm({ description: event.target.value })
            clearError("description")
          }}
          rows={2}
          placeholder="add a description [about 20 words]…"
          className={classnames(
            formStyles.textarea,
            styles.wideInput,
            styles.descriptionInput,
            { [formStyles.inputError]: errors.description }
          )}
          {...aria.props("description", errors.description)}
        />
        {errors.description && (
          <InputError
            id={aria.id("description")}
            error={errors.description.slice(0, 1)}
          />
        )}
        <CharacterCounter
          currentLength={form.description.length}
          maxLength={projectDescriptionMaxLength}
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
              onChange={(event) => {
                setImageFile(event.target.files?.[0] ?? null)
                clearError("image")
              }}
              className={styles.hiddenFileInput}
            />
          </label>
          {imageFile && (
            <span className={styles.fileName}>{imageFile.name}</span>
          )}
        </div>
        {errors.image && (
          <InputError id={aria.id("image")} error={errors.image.slice(0, 1)} />
        )}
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
