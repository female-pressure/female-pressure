import React from "react"
import classnames from "classnames"
import styles from "@/components/form/Form.module.scss"

interface CharacterCounterProps {
  currentLength: number
  maxLength: number
  error?: string | boolean
  className?: string
  style?: React.CSSProperties
}

const CharacterCounter: React.FC<CharacterCounterProps> = ({
  currentLength,
  maxLength,
  error,
  className,
  style,
}) => {
  if (error) {
    return null
  } // hide counter when there's an error

  return (
    <div
      aria-live="polite"
      className={classnames(
        styles.characterCounter,
        currentLength === maxLength && styles.characterCounterLimitReached,
        className
      )}
      style={style}
    >
      {currentLength}/{maxLength}
    </div>
  )
}

export default CharacterCounter
