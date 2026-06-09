"use client"

import classnames from "classnames"
import { useState } from "react"

import InfoBubble from "@/components/shared/InfoBubble"
import formStyles from "@/components/form/Form.module.scss"
import styles from "./AdminSlugEditForm.module.scss"

interface Props {
  currentSlug: string
  slugRaw?: string | null
  slugCount?: number | null
}

interface AdminSlugEditFieldProps {
  id: string
  name: string
  label: string
  info: React.ReactNode
  placeholder: string
  value: string
  onChange: (value: string) => void
}

function getFallbackSlugParts(slug: string) {
  const match = slug.match(/^(.*?)(\d+)$/)
  return {
    slugRaw: match?.[1] || slug,
    slugCount: match?.[2] || "",
  }
}

const sanitizeSlugRaw = (value: string) => value.replace(/[^a-z0-9-]/g, "")

const sanitizeSlugCount = (value: string) => {
  const normalized = value.toLowerCase()
  return "null".startsWith(normalized)
    ? normalized
    : normalized.replace(/\D/g, "")
}

const AdminSlugEditField = ({
  id,
  name,
  label,
  info,
  placeholder,
  value,
  onChange,
}: AdminSlugEditFieldProps) => (
  <>
    <div className={formStyles.labelGroup}>
      <label htmlFor={id} className={formStyles.label}>
        {label}
      </label>
      <InfoBubble>{info}</InfoBubble>
    </div>
    <input
      id={id}
      name={name}
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={formStyles.input}
    />
  </>
)

const AdminSlugEditForm = ({ currentSlug, slugRaw, slugCount }: Props) => {
  const fallbackSlug = getFallbackSlugParts(currentSlug)
  const slugRawPlaceholder = slugRaw ?? fallbackSlug.slugRaw
  const slugCountPlaceholder =
    slugCount === null || slugCount === undefined
      ? fallbackSlug.slugCount
      : slugCount.toString()
  const [slugRawValue, setSlugRawValue] = useState("")
  const [slugCountValue, setSlugCountValue] = useState("")

  return (
    <div className={formStyles.formWrapper}>
      <div className={formStyles.formGroup}>
        <AdminSlugEditField
          id="slug_raw"
          name="slug_raw"
          label="slug_raw"
          info={
            <>
              slug_raw is generated from the display name and editable here if
              needed. allowed characters are lowercase letters [a-z], digits
              [0-9] and dashes [-]. a dash can&apos;t be at the start or end,
              and two or more dashes can&apos;t appear in a row.
            </>
          }
          placeholder={slugRawPlaceholder}
          value={slugRawValue}
          onChange={(value) => setSlugRawValue(sanitizeSlugRaw(value))}
        />

        <div className={styles.fieldGap}>
          <AdminSlugEditField
            id="slug_count"
            name="slug_cnt"
            label="slug_count"
            info={
              <>
                the profile url is built from slug_raw and slug_count. when two
                or more members share the same slug_raw, a number, slug_count,
                is appended to keep them unique. leave the field empty or enter
                [null] if not needed.
              </>
            }
            placeholder={slugCountPlaceholder}
            value={slugCountValue}
            onChange={(value) => setSlugCountValue(sanitizeSlugCount(value))}
          />
        </div>

        <button
          type="button"
          className={classnames(
            formStyles.submitButton,
            formStyles.accountSettings
          )}
          disabled
        >
          change slug
        </button>
      </div>
    </div>
  )
}

export default AdminSlugEditForm
