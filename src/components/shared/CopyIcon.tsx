"use client"

import type { ComponentPropsWithoutRef, MouseEvent } from "react"

import classnames from "classnames"
import { useEffect, useRef, useState } from "react"
import MaskedIcon from "@/components/shared/MaskedIcon"
import copySymbol from "../../../public/symbols/copySymbol.svg"
import checkSymbol from "../../../public/symbols/checkSymbol.svg"
import styles from "@/components/form/Form.module.scss"

const CONFIRM_MS = 350

interface Props extends Omit<
  ComponentPropsWithoutRef<"button">,
  "onClick" | "children"
> {
  // without it, only the icon is shown (e.g. in a legend)
  text?: string
  alt?: string
}

const CopyIcon = ({ text, alt = "copy", className, ...rest }: Props) => {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const icon = (
    <MaskedIcon
      src={copied ? checkSymbol : copySymbol}
      alt={text === undefined ? alt : ""}
      width={16}
      height={16}
      color="var(--fp-accent-text, var(--fp-teal))"
      className={styles.copyIcon}
    />
  )

  if (text === undefined) {
    return <span className={className}>{icon}</span>
  }

  // the row or heading behind it must not react to the click
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    event.stopPropagation()
    navigator.clipboard.writeText(text).then(
      () => {
        setCopied(true)
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setCopied(false), CONFIRM_MS)
      },
      () => {}
    )
  }

  return (
    <button
      type="button"
      aria-label={alt}
      title={alt}
      {...rest}
      className={classnames(styles.copyButton, className)}
      onClick={handleClick}
    >
      {icon}
    </button>
  )
}

export default CopyIcon
