import classnames from "classnames"
import Image from "next/image"
import { useState } from "react"
import z from "zod"

import { detectServiceFromUrl } from "@/lib/service"

import ServiceIcon from "@/app/components/p/ServiceIcon"
import addSymbol from "../../../../public/symbols/addSymbol.svg"
import xSymbol from "../../../../public/symbols/xSymbol.svg"

import addableStyles from "./AddableField.module.scss"
import styles from "./WebLinks.module.scss"
import formStyles from "../../styles/form.module.scss"

interface Props {
  links: Array<{ url: string; service: string | null }> | null
  setLinks: (links: Props["links"]) => void
  maxFields: number
  hasError: boolean
}

const LinkListWidget = (props: Props) => {
  const [currentLink, setCurrentLink] = useState("")

  const urlValidator = z.url()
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

  return (
    <div className={addableStyles.addableField}>
      {(props.links ?? []).map((link, index) => {
        const service = link.service || detectServiceFromUrl(link.url)
        return (
          <div key={index} className={addableStyles.addableInputGroup}>
            <input
              type="text"
              value={link.url || ""}
              onChange={(e) => {
                const updatedLinks = [...(props.links ?? [])]
                const detectedService =
                  detectServiceFromUrl(e.target.value) || "weblink"
                updatedLinks[index] = {
                  url: e.target.value,
                  service: detectedService,
                }
                props.setLinks(updatedLinks)
              }}
              placeholder="web link"
              className={classnames(
                formStyles.input,
                addableStyles.inputWithIcon,
                styles.inputWithLeftIcon,
                props.hasError &&
                  !urlValidator.safeParse(link.url).success &&
                  formStyles.inputError
              )}
            />
            <div className={styles.inputIconLeft}>
              <ServiceIcon service={service} size={18} />
            </div>
            <Image
              src={xSymbol}
              alt="clear"
              width={18}
              height={18}
              onClick={() => {
                const updatedLinks = (props.links ?? []).filter(
                  (_, i) => i !== index
                )
                props.setLinks(updatedLinks)
              }}
              className={addableStyles.inputIcon}
            />
          </div>
        )
      })}
      {(props.links ?? []).length < props.maxFields && (
        <div className={addableStyles.addableInputGroup}>
          <input
            type="text"
            value={currentLink}
            onChange={(e) => {
              setCurrentLink(e.target.value)
            }}
            placeholder="add web link"
            className={classnames(
              formStyles.input,
              addableStyles.inputWithIcon,
              styles.inputWithLeftIcon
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
          <div className={styles.inputIconLeft}>
            <ServiceIcon
              service={detectServiceFromUrl(currentLink ?? "")}
              size={18}
            />
          </div>
          <div
            className={addableStyles.addSymbolWrapper}
            onClick={() => {
              setWebLink(currentLink.trim())
              setCurrentLink("")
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
