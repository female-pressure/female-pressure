import { useEffect, useState, useRef } from "react"
import style from "./FlashMessage.module.scss"

interface Props {
  children: React.ReactNode
  isVisible?: boolean
  duration?: number // Duration in seconds
  variant?: "success" | "error" | "warning" | "notice"
  callback?: () => void
}

export default function FlashMessage({
  children,
  isVisible = false,
  duration = 4,
  variant = "success",
  callback,
}: Props) {
  const [show, setShow] = useState(isVisible)
  const messageRef = useRef<HTMLDivElement>(null)

  function dismiss() {
    setShow(false)
    if (callback) callback()
  }

  useEffect(() => {
    setShow(isVisible)

    let timer: NodeJS.Timeout
    if (isVisible && variant !== "notice" && variant !== "warning") {
      timer = setTimeout(dismiss, duration * 1000)
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        messageRef.current &&
        !messageRef.current.contains(event.target as Node)
      ) {
        dismiss()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)

    return () => {
      clearTimeout(timer)
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isVisible, duration])

  if (!show) return null

  const variantClass =
    variant === "error"
      ? style.errorFlashMessage
      : variant === "warning"
        ? style.warningFlashMessage
        : variant === "notice"
          ? style.noticeFlashMessage
          : ""

  return (
    <div className={`${style.flashMessage} ${variantClass}`} ref={messageRef}>
      <span className={style.message}>{children}</span>
    </div>
  )
}
