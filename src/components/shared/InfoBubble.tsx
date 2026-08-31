"use client"

import classnames from "classnames"
import Image from "next/image"
import { useEffect, useId, useRef, useState } from "react"
import infoWarning from "../../../public/symbols/infoWarning.svg"
import styles from "./InfoBubble.module.scss"

interface Props {
  children: React.ReactNode
  warning?: boolean
}

const InfoIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width={16}
    height={16}
    viewBox="0 -1 18 18"
    fill="none"
    role="img"
    aria-label="info"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 17C13.9706 17 18 12.9706 18 8C18 3.02944 13.9706 -1 9 -1C4.02944 -1 0 3.02944 0 8C0 12.9706 4.02944 17 9 17Z"
      fill="currentColor"
    />
    <path
      d="M9.73999 12.2102C9.73999 12.4002 9.62999 12.5102 9.43999 12.5102H8.55999C8.36999 12.5102 8.25999 12.4002 8.25999 12.2102L8.30999 6.37023C8.30999 6.18023 8.41999 6.07023 8.60999 6.07023H9.38999C9.57999 6.07023 9.68999 6.18023 9.68999 6.37023L9.73999 12.2102ZM9.69999 4.57023C9.69999 4.76023 9.58999 4.87023 9.39999 4.87023H8.61999C8.42999 4.87023 8.31999 4.76023 8.31999 4.57023V3.79023C8.31999 3.60023 8.42999 3.49023 8.61999 3.49023H9.39999C9.58999 3.49023 9.69999 3.60023 9.69999 3.79023V4.57023Z"
      fill="black"
    />
  </svg>
)

const InfoBubble = ({ children, warning }: Props) => {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const tooltipId = useId()

  useEffect(() => {
    if (!open) {
      return
    }

    const closeOnOutside = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }

    document.addEventListener("pointerdown", closeOnOutside)
    document.addEventListener("keydown", closeOnEscape)
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside)
      document.removeEventListener("keydown", closeOnEscape)
    }
  }, [open])

  return (
    <div className={styles.infoBubble} ref={wrapperRef}>
      <button
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={tooltipId}
        aria-label="more information"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
      >
        {warning ? (
          <Image src={infoWarning} alt="warning" width={16} height={16} />
        ) : (
          <InfoIcon className={styles.infoIcon} />
        )}
      </button>
      <div
        id={tooltipId}
        className={classnames(
          styles.tooltip,
          warning && styles.warning,
          open && styles.open
        )}
      >
        {children}
      </div>
    </div>
  )
}

export default InfoBubble
