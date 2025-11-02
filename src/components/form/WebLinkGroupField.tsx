import classnames from "classnames"
import Image from "next/image"
import { useState } from "react"
import { regexes, url as zodUrl } from "zod"

import { detectServiceFromUrl } from "@/lib/service"
import { invalidUrlError } from "@/lib/zod"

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

const LinkListWidget = (props: Props) => {
  const [currentLink, setCurrentLink] = useState<string>("")

  const urlValidator = zodUrl({
    protocol: /^https?$/,
    hostname: regexes.domain,
    message: invalidUrlError,
    normalize: true,
  })
  const linkIsDuplicate = (url: string) =>
    (props.links ?? []).some((link) => link.url === url)

  const setWebLink = (value: string) => {
    if (!value) {
      return
    }
    if (linkIsDuplicate(value)) {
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
          props.errors && !urlValidator.safeParse(link.url).success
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
        <div className={styles.webLinkInputContainer}>
          <input
            type="text"
            value={currentLink}
            onChange={(e) => {
              setCurrentLink(e.target.value)
            }}
            placeholder="add web link"
            className={classnames(
              formStyles.input,
              styles.inputWithLeftIcon,
              hasLinksError && formStyles.inputError
            )}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                setWebLink(e.currentTarget.value.trim())
                setCurrentLink("")
              }
            }}
            onBlur={(e) => {
              setWebLink(e.currentTarget.value.trim())
              setCurrentLink("")
            }}
          />
          <div
            className={classnames(
              styles.inputIconLeft,
              hasLinksError && "errorIcon"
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
              hasLinksError && addableStyles.errorState // <-- add conditional class
            )}
            onClick={(e) => {
              const input = e.currentTarget.parentElement?.querySelector(
                "input"
              ) as HTMLInputElement
              if (input) {
                setWebLink(input.value.trim())
                input.value = ""
              }
            }}
          >
            <Image src={addSymbol} alt="add" width={18} height={18} />
          </div>
        </div>
      )}
    </div>
  )
}

export default LinkListWidget
