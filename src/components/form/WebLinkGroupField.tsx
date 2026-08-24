import classnames from "classnames"
import Image from "next/image"
import { useEffect, useState } from "react"

import { detectServiceFromUrl } from "@/lib/service"
import {
  duplicateLinkError,
  invalidUrlError,
} from "@/lib/validation/errorMessages"
import {
  normalizeUrlForStorage,
  urlValidator,
} from "@/lib/validation/validators"

import InputError from "./InputError"
import MaskedIcon from "@/components/shared/MaskedIcon"
import ServiceIcon from "@/components/p/ServiceIcon"
import SortableFieldList from "@/components/shared/SortableFieldList"
import DragHandle from "@/components/shared/DragHandle"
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
  placeholder?: string
  sortable?: boolean
}

interface WebLinkEntry {
  id: string
  link: { url: string; service: string | null }
}

const makeId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `id-${Math.random().toString(36).slice(2)}`

const WebLinkGroupField = (props: Props) => {
  const [currentLink, setCurrentLink] = useState<string>("")
  const [currentLinkError, setCurrentLinkError] = useState<string | null>(null)
  const [lastEditedIndex, setLastEditedIndex] = useState<number | null>(null)

  const links = props.links ?? []

  // stable per-row ids for drag-and-drop, kept in lockstep with links
  const [ids, setIds] = useState<string[]>(() => links.map(() => makeId()))

  useEffect(() => {
    setIds((prev) =>
      prev.length === links.length
        ? prev
        : links.map((_, i) => prev[i] ?? makeId())
    )
  }, [links.length])

  const normalizeUrlForCompare = (value: string) => {
    const trimmed = value.trim()
    if (!trimmed) {
      return ""
    }
    const parsed = urlValidator.safeParse(trimmed)
    return parsed.success ? parsed.data : trimmed.toLowerCase()
  }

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
      setCurrentLinkError(duplicateLinkError)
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
    const normalized = normalizeUrlForStorage(trimmed)
    const service = detectServiceFromUrl(normalized)
    setIds((prev) => [...prev, makeId()])
    props.setLinks([...(props.links ?? []), { url: normalized, service }])
  }

  const removeLink = (index: number) => {
    setLastEditedIndex(null)
    setIds((prev) => prev.filter((_, i) => i !== index))
    props.setLinks(links.filter((_, i) => i !== index))
  }

  const handleReorder = (reordered: WebLinkEntry[]) => {
    setLastEditedIndex(null)
    setIds(reordered.map((entry) => entry.id))
    props.setLinks(reordered.map((entry) => entry.link))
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
      return duplicateLinkError
    }

    const result = urlValidator.safeParse(trimmed)
    if (!result.success) {
      return invalidUrlError
    }

    return null
  }

  const renderLinkBody = (
    link: { url: string; service: string | null },
    index: number
  ) => {
    const service = link.service || detectServiceFromUrl(link.url)
    const linkError = getLinkError(link.url || "", index)
    // a valid, saved url makes the service icon a shortcut that opens the link
    // in a new tab; the input stays fully editable. while a url is being typed
    // or is invalid, the icon stays a plain (non-clickable) icon.
    const isValidUrl = urlValidator.safeParse(link.url || "").success

    return (
      <>
        <div className={styles.webLinkInputContainer}>
          <div
            className={classnames(
              styles.inputIconLeft,
              (linkError || props.hasError) && "errorIcon"
            )}
          >
            {isValidUrl ? (
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer noopener"
                className={styles.iconLink}
                title={link.url}
                aria-label="open link in a new tab"
              >
                <ServiceIcon service={service} size={18} />
              </a>
            ) : (
              <ServiceIcon service={service} size={18} />
            )}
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
                removeLink(index)
                return
              }

              const normalized = normalizeUrlForStorage(trimmed)
              const nextLinks = [...links]
              const nextService = detectServiceFromUrl(normalized) || "weblink"
              nextLinks[index] = { url: normalized, service: nextService }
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
              onClick={() => removeLink(index)}
              className={classnames(styles.inputIconRight, "errorIcon")}
            />
          ) : (
            <MaskedIcon
              src={xSymbol}
              alt="clear"
              width={18}
              height={18}
              color="var(--fp-accent-text, #3bc0a3)"
              onClick={() => removeLink(index)}
              className={classnames(
                styles.inputIconRight,
                linkError && "errorIcon"
              )}
            />
          )}
        </div>
        {linkError && <InputError error={linkError} />}
      </>
    )
  }

  const entries: WebLinkEntry[] = links.map((link, index) => ({
    id: ids[index] ?? `tmp-${index}`,
    link,
  }))

  return (
    <div className={addableStyles.addableField}>
      {entries.length > 0 &&
        (props.readOnly || props.sortable === false ? (
          entries.map(({ id, link }, index) => (
            <div key={id} className={styles.webLinkFieldUnit}>
              {renderLinkBody(link, index)}
            </div>
          ))
        ) : (
          <SortableFieldList
            items={entries}
            getId={(entry) => entry.id}
            onReorder={handleReorder}
            layout="stack"
            renderItem={({ item, handleProps }) => {
              const index = entries.findIndex((entry) => entry.id === item.id)
              return (
                <>
                  <DragHandle {...handleProps} />
                  <div className={addableStyles.sortableRowContent}>
                    <div className={styles.webLinkFieldUnit}>
                      {renderLinkBody(item.link, index)}
                    </div>
                  </div>
                </>
              )
            }}
          />
        ))}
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
              placeholder={props.placeholder ?? "add web link"}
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
                size={18}
              />
            </div>
            <div
              className={classnames(
                addableStyles.addSymbolWrapper,
                (hasLinksMinError || currentLinkError) &&
                  addableStyles.errorState
              )}
              onClick={(e) => {
                // the link cannot be added, so the button clears it instead
                if (currentLinkError) {
                  setCurrentLink("")
                  setCurrentLinkError(null)
                  return
                }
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
              <Image
                src={currentLinkError ? xSymbol : addSymbol}
                alt={currentLinkError ? "clear" : "add"}
                width={18}
                height={18}
              />
            </div>
          </div>
          {currentLinkError && <InputError error={currentLinkError} />}
        </div>
      )}
    </div>
  )
}

export default WebLinkGroupField
