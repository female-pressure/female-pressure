import React from "react"
import classnames from "classnames"
import styles from "@/components/form/Form.module.scss"

interface CharacterCounterProps {
  currentLength: number
  maxLength: number
  error?: string | boolean
  // countdown: show remaining (max - current) instead of "current/max"; turns red
  // at 0 and continues into negative numbers when over the limit
  countdown?: boolean
  className?: string
  style?: React.CSSProperties
}

const CharacterCounter: React.FC<CharacterCounterProps> = ({
  currentLength,
  maxLength,
  error,
  countdown = false,
  className,
  style,
}) => {
  if (error) {
    return null
  } // hide counter when there's an error

  const limitReached = countdown
    ? currentLength >= maxLength
    : currentLength === maxLength

  return (
    <div
      aria-live="polite"
      className={classnames(
        styles.characterCounter,
        limitReached && styles.characterCounterLimitReached,
        className
      )}
      style={style}
    >
      {countdown ? maxLength - currentLength : `${currentLength}/${maxLength}`}
    </div>
  )
}

export default CharacterCounter
