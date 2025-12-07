import classnames from "classnames"
import Image from "next/image"
import { useState } from "react"

import { detectServiceFromUrl } from "@/lib/service"
import { invalidUrlError } from "@/lib/validation/errorMessages"
import { urlValidator } from "@/lib/validation/validators"

import InputError from "./InputError"
import ServiceIcon from "@/components/p/ServiceIcon"
import addSymbol from "../../../public/symbols/addSymbol.svg"
import xSymbol from "../../../public/symbols/xSymbol.svg"

import addableStyles from "./AddableField.module.scss"
import styles from "./WebLinkGroupField.module.scss"
import formStyles from "./Form.module.scss"

interface Props {
  links: Array<{ url: string; service: string | null }>
  setLinks: (links: Props["links"]) => void
  maxFields: number
  errors?: string[]
}

const WebLinkGroupField = (props: Props) => {
  const [currentLink, setCurrentLink] = useState<string>("")
  const [currentLinkError, setCurrentLinkError] = useState<string | null>(null)

  const linkIsDuplicate = (url: string) =>
    (props.links ?? []).some((link) => link.url === url)

  const validateCurrentLink = (value: string) => {
    if (!value.trim()) {
      setCurrentLinkError(null)
      return true
    }

    if (linkIsDuplicate(value)) {
      setCurrentLinkError("you already added this link.")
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
    if (!value) {
      return
    }
    if (!validateCurrentLink(value)) {
      return
    }
    const service = detectServiceFromUrl(value)
    props.setLinks([...(props.links ?? []), { url: value, service }])
  }
  const hasLinksError = props.errors?.includes(
    "please provide at least one link."
  )

  return (
    <div className={addableStyles.addableField}>
      {(props.links ?? []).map((link, index) => {
        const service = link.service || detectServiceFromUrl(link.url)
        const validationError =
          props.errors || !urlValidator.safeParse(link.url).success

        return (
          <div key={index} className={styles.webLinkFieldUnit}>
            <div className={styles.webLinkInputContainer}>
              <div
                className={classnames(
                  styles.inputIconLeft,
                  validationError && "errorIcon"
                )}
              >
                <ServiceIcon service={service} size={18} />
              </div>
              <input
                type="text"
                value={link.url || ""}
                onChange={(e) => {
                  const links = props.links ?? []
                  const service =
                    detectServiceFromUrl(e.target.value) || "weblink"
                  links[index] = { url: e.target.value, service }
                  props.setLinks(links)
                }}
                placeholder="web link"
                className={classnames(
                  styles.inputWithLeftIcon,
                  formStyles.input,
                  validationError && formStyles.inputError
                )}
              />

              <Image
                src={xSymbol}
                alt="clear"
                width={19}
                height={19}
                onClick={() => {
                  const links = (props.links ?? []).filter(
                    (_, i) => i !== index
                  )
                  props.setLinks(links)
                }}
                className={classnames(
                  styles.inputIconRight,
                  validationError && "errorIcon"
                )}
              />
            </div>
            {validationError && <InputError error={invalidUrlError} />}
          </div>
        )
      })}
      {(props.links ?? []).length < props.maxFields && (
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
                (hasLinksError || currentLinkError) && formStyles.inputError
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
                (hasLinksError || currentLinkError) && "errorIcon"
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
                (hasLinksError || currentLinkError) && addableStyles.errorState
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
