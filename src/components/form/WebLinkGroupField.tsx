import classnames from "classnames"
import Image from "next/image"
import { useState } from "react"

import { detectServiceFromUrl } from "@/lib/service"
import {
  duplicateEntryError,
  invalidUrlError,
} from "@/lib/validation/errorMessages"
import { urlValidator } from "@/lib/validation/validators"

import InputError from "./InputError"
import MaskedIcon from "@/components/shared/MaskedIcon"
import ServiceIcon from "@/components/p/ServiceIcon"
import addSymbol from "../../../public/symbols/addSymbol.svg"
import xSymbol from "../../../public/symbols/xSymbol.svg"
import xSymbolError from "../../../public/symbols/xSymbolError.svg"

import addableStyles from "./AddableField.module.scss"
import styles from "./WebLinkGroupField.module.scss"
import formStyles from "./Form.module.scss"

interface Props {
  links: Array<{ url: string; service: string | null }>
  setLinks: (links: Props["links"]) => void
  maxFields: number
  errors?: string[]
  hasError?: boolean
  readOnly?: boolean
}

const WebLinkGroupField = (props: Props) => {
  const [currentLink, setCurrentLink] = useState<string>("")
  const [currentLinkError, setCurrentLinkError] = useState<string | null>(null)
  const [lastEditedIndex, setLastEditedIndex] = useState<number | null>(null)

  const normalizeUrlForCompare = (value: string) => {
    const trimmed = value.trim()
    if (!trimmed) {
      return ""
    }
    const parsed = urlValidator.safeParse(trimmed)
    return parsed.success ? parsed.data : trimmed.toLowerCase()
  }

  const links = props.links ?? []

  const isDuplicateUrl = (url: string, skipIndex?: number) => {
    const normalized = normalizeUrlForCompare(url)
    if (!normalized) {
      return false
    }

    const existing = links
      .filter((_, i) => i !== skipIndex)
      .map((link) => normalizeUrlForCompare(link.url))
      .filter(Boolean)

    return existing.includes(normalized)
  }

  const validateCurrentLink = (value: string) => {
    if (!value.trim()) {
      setCurrentLinkError(null)
      return true
    }

    if (isDuplicateUrl(value)) {
      setCurrentLinkError(duplicateEntryError)
      return false
    }

    const result = urlValidator.safeParse(value)
    if (!result.success) {
      setCurrentLinkError(invalidUrlError)
      return false
    }

    setCurrentLinkError(null)
    return true
  }

  const setWebLink = (value: string) => {
    const trimmed = value.trim()
    if (!trimmed) {
      return
    }
    if (!validateCurrentLink(trimmed)) {
      return
    }
    const service = detectServiceFromUrl(trimmed)
    props.setLinks([...(props.links ?? []), { url: trimmed, service }])
  }

  const hasLinksMinError =
    (props.links ?? []).length === 0 && (props.errors ?? []).length > 0

  const getLinkError = (url: string, index: number) => {
    const trimmed = url.trim()
    if (!trimmed) {
      return invalidUrlError
    }

    // Only show duplicate on the field that was just edited.
    if (lastEditedIndex === index && isDuplicateUrl(trimmed, index)) {
      return duplicateEntryError
    }

    const result = urlValidator.safeParse(trimmed)
    if (!result.success) {
      return invalidUrlError
    }

    return null
  }

  return (
    <div className={addableStyles.addableField}>
      {links.map((link, index) => {
        const service = link.service || detectServiceFromUrl(link.url)
        const linkError = getLinkError(link.url || "", index)

        return (
          <div key={index} className={styles.webLinkFieldUnit}>
            <div className={styles.webLinkInputContainer}>
              <div
                className={classnames(
                  styles.inputIconLeft,
                  (linkError || props.hasError) && "errorIcon"
                )}
              >
                <ServiceIcon service={service} size={18} />
              </div>
              <input
                type="text"
                value={link.url || ""}
                onChange={(e) => {
                  setLastEditedIndex(index)
                  const nextLinks = [...links]
                  const nextUrl = e.target.value
                  const nextService = detectServiceFromUrl(nextUrl) || "weblink"
                  nextLinks[index] = { url: nextUrl, service: nextService }
                  props.setLinks(nextLinks)
                }}
                onBlur={(e) => {
                  setLastEditedIndex(index)
                  const trimmed = e.target.value.trim()
                  if (trimmed === "") {
                    setLastEditedIndex(null)
                    props.setLinks(links.filter((_, i) => i !== index))
                    return
                  }

                  const nextLinks = [...links]
                  const nextService = detectServiceFromUrl(trimmed) || "weblink"
                  nextLinks[index] = { url: trimmed, service: nextService }
                  props.setLinks(nextLinks)
                }}
                placeholder="web link"
                className={classnames(
                  styles.inputWithLeftIcon,
                  formStyles.input,
                  (linkError || props.hasError) && formStyles.inputError
                )}
              />

              {props.hasError ? (
                <Image
                  src={xSymbolError}
                  alt="clear"
                  width={18}
                  height={18}
                  onClick={() => {
                    setLastEditedIndex(null)
                    props.setLinks(links.filter((_, i) => i !== index))
                  }}
                  className={classnames(styles.inputIconRight, "errorIcon")}
                />
              ) : (
                <MaskedIcon
                  src={xSymbol}
                  alt="clear"
                  width={18}
                  height={18}
                  color="var(--fp-accent-text, #3bc0a3)"
                  onClick={() => {
                    setLastEditedIndex(null)
                    props.setLinks(links.filter((_, i) => i !== index))
                  }}
                  className={classnames(
                    styles.inputIconRight,
                    linkError && "errorIcon"
                  )}
                />
              )}
            </div>
            {linkError && <InputError error={linkError} />}
          </div>
        )
      })}
      {!props.readOnly && (props.links ?? []).length < props.maxFields && (
        <div className={styles.webLinkFieldUnit}>
          <div className={styles.webLinkInputContainer}>
            <input
              type="text"
              value={currentLink}
              onChange={(e) => {
                const value = e.target.value
                setCurrentLink(value)
                // Clear error while typing
                if (currentLinkError) {
                  setCurrentLinkError(null)
                }
              }}
              placeholder="add web link"
              className={classnames(
                formStyles.input,
                styles.inputWithLeftIcon,
                (hasLinksMinError || currentLinkError) && formStyles.inputError
              )}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  const trimmed = e.currentTarget.value.trim()
                  if (validateCurrentLink(trimmed)) {
                    setWebLink(trimmed)
                    setCurrentLink("")
                    setCurrentLinkError(null)
                  }
                }
              }}
              onBlur={(e) => {
                const trimmed = e.currentTarget.value.trim()
                if (trimmed) {
                  if (validateCurrentLink(trimmed)) {
                    setWebLink(trimmed)
                    setCurrentLink("")
                    setCurrentLinkError(null)
                  }
                  // If validation failed, error is already set by validateCurrentLink
                } else {
                  // Clear error if field is empty
                  setCurrentLinkError(null)
                }
              }}
            />
            <div
              className={classnames(
                styles.inputIconLeft,
                (hasLinksMinError || currentLinkError) && "errorIcon"
              )}
            >
              <ServiceIcon
                service={detectServiceFromUrl(currentLink ?? "")}
                size={20}
              />
            </div>
            <div
              className={classnames(
                addableStyles.addSymbolWrapper,
                (hasLinksMinError || currentLinkError) &&
                  addableStyles.errorState
              )}
              onClick={(e) => {
                const input = e.currentTarget.parentElement?.querySelector(
                  "input"
                ) as HTMLInputElement
                if (input) {
                  const trimmed = input.value.trim()
                  if (validateCurrentLink(trimmed)) {
                    setWebLink(trimmed)
                    setCurrentLink("")
                    setCurrentLinkError(null)
                  }
                }
              }}
            >
              <Image src={addSymbol} alt="add" width={18} height={18} />
            </div>
          </div>
          {currentLinkError && <InputError error={currentLinkError} />}
        </div>
      )}
    </div>
  )
}

export default WebLinkGroupField
