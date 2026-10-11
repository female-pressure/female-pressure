"use client"

import classnames from "classnames"
import { useState } from "react"

import type { MediaDomain } from "@/interfaces/models/mediaDomain"
import { detectServiceFromUrl } from "@/lib/service"
import { normalizeWebLink, urlValidator } from "@/lib/validation/validators"
import ServiceIcon from "@/components/p/ServiceIcon"
import ErrorMark from "./ErrorMark"
import InputError, { invalidAria } from "./InputError"
import formStyles from "./Form.module.scss"
import styles from "./WebLinkGroupField.module.scss"

interface Props {
  id?: string
  value: string
  onChange: (value: string) => void
  mediaDomains: MediaDomain[]
  // the form's own message, e.g. that a required link is missing
  error?: string
  errorId: string
  placeholder?: string
}

// a single web link, checked and normalised when the field is left
const WebLinkField = ({
  id,
  value,
  onChange,
  mediaDomains,
  error,
  errorId,
  placeholder = "enter a web link",
}: Props) => {
  const [linkError, setLinkError] = useState<string | null>(null)
  const message = linkError ?? error
  const parsed = urlValidator.safeParse(value)
  const href = value.trim() && parsed.success ? parsed.data : null
  const icon = (
    <ServiceIcon
      service={detectServiceFromUrl(value, mediaDomains)}
      size={18}
    />
  )

  return (
    <div>
      <div className={styles.webLinkInputContainer}>
        <div className={styles.inputIconLeft}>
          {message ? (
            <ErrorMark />
          ) : href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconLink}
              title={href}
              aria-label="open link in a new tab"
            >
              {icon}
            </a>
          ) : (
            icon
          )}
        </div>
        <input
          id={id}
          type="text"
          value={value}
          onChange={(event) => {
            onChange(event.target.value)
            setLinkError(null)
          }}
          onBlur={() => {
            const trimmed = value.trim()
            if (!trimmed) {
              onChange("")
              return
            }
            const result = urlValidator.safeParse(trimmed)
            if (!result.success) {
              setLinkError(result.error.issues[0].message)
              return
            }
            onChange(normalizeWebLink(trimmed))
          }}
          placeholder={placeholder}
          className={classnames(
            formStyles.input,
            message && [formStyles.inputError, formStyles.inputErrorInEntry]
          )}
          {...invalidAria(!!message, errorId)}
        />
      </div>
      {message && <InputError id={errorId} error={message} />}
    </div>
  )
}

export default WebLinkField
