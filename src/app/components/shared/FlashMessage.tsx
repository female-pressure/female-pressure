import { useEffect, useState } from "react"
import Image from "next/image"
import style from "./FlashMessage.module.scss"
import xSymbol from "../../../../public/symbols/xSymbol.svg"

interface Props {
  children: React.ReactNode
  isVisible?: boolean
  duration?: number // Duration in seconds
}

export default function FlashMessage({
  children,
  isVisible = false,
  duration,
}: Props) {
  const [shouldShow, setShouldShow] = useState(isVisible)

  useEffect(() => {
    setShouldShow(isVisible)

    if (isVisible && duration) {
      const timer = setTimeout(() => {
        setShouldShow(false)
      }, duration * 1000) // convert seconds to milliseconds

      return () => clearTimeout(timer)
    }
  }, [isVisible, duration])

  const handleClose = () => {
    setShouldShow(false)
  }

  if (!shouldShow) return null

  return (
    <div className={style.flashMessage}>
      <span className={style.message}>{children}</span>
      <button className={style.closeButton} aria-label="Close message">
        <Image
          src={xSymbol}
          onClick={handleClose}
          alt="close"
          width={16}
          height={16}
        />
      </button>
    </div>
  )
}
