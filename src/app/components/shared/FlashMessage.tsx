import { useEffect, useState, useRef } from "react"
import style from "./FlashMessage.module.scss"
// import xSymbol from "../../../../public/symbols/xSymbol.svg"
// import Image from "next/image"

interface Props {
  children: React.ReactNode
  isVisible?: boolean
  duration?: number // Duration in seconds
  variant?: "success" | "error"
}

export default function FlashMessage({
  children,
  isVisible = false,
  duration = 3,
  variant = "success",
}: Props) {
  const [shouldShow, setShouldShow] = useState(isVisible)
  const messageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setShouldShow(isVisible)

    let timer: NodeJS.Timeout
    if (isVisible) {
      timer = setTimeout(() => {
        setShouldShow(false)
      }, duration * 1000)
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        messageRef.current &&
        !messageRef.current.contains(event.target as Node)
      ) {
        setShouldShow(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)

    return () => {
      clearTimeout(timer)
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isVisible, duration])

  if (!shouldShow) return null

  return (
    <div
      className={`${style.flashMessage} ${variant === "error" ? style.errorFlashMessage : ""}`}
      ref={messageRef}
    >
      <span className={style.message}>{children}</span>
    </div>
  )
}
