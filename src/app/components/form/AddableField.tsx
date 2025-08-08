"use client"

import classnames from "classnames"
import React, { useState } from "react"
import Image from "next/image"
import clearSymbol from "../../../../public/symbols/xSymbol.svg"
import addSymbol from "../../../../public/symbols/addSymbol.svg"
import styles from "./AddableField.module.scss"
import formStyles from "../../styles/form.module.scss"

interface AddableFieldProps {
  values: string[]
  onChange: (values: string[]) => void
  placeholder: string
  maxFields?: number
  hasError?: boolean
}

const AddableField = ({
  values = [],
  onChange,
  placeholder,
  maxFields = 3,
  hasError,
}: AddableFieldProps) => {
  const [currentInput, setCurrentInput] = useState("")

  const handleAdd = (value: string) => {
    if (value.trim() && !values.includes(value.trim())) {
      onChange([...values, value.trim()])
      setCurrentInput("")
    }
  }

  const handleChange = (index: number, value: string) => {
    const newValues = [...values]
    newValues[index] = value
    onChange(newValues)
  }

  const handleRemove = (index: number) => {
    const newValues = values.filter((_, i) => i !== index)
    onChange(newValues)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      handleAdd(currentInput)
    }
  }

  const handleBlur = () => {
    if (currentInput.trim()) {
      handleAdd(currentInput)
    }
  }

  const canAddMore = values.length < maxFields

  return (
    <div className={styles.addableField}>
      {values.map((value, index) => (
        <div key={index} className={styles.addableInputGroup}>
          <input
            type="text"
            value={value}
            onChange={(e) => handleChange(index, e.target.value)}
            placeholder={placeholder}
            className={classnames(
              formStyles.input,
              styles.inputWithIcon,
              hasError && formStyles.inputError
            )}
          />
          <Image
            src={clearSymbol}
            alt="clear"
            width={18}
            height={18}
            onClick={() => handleRemove(index)}
            className={styles.inputIcon}
          />
        </div>
      ))}
      {canAddMore && (
        <div className={styles.addableInputGroup}>
          <input
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            placeholder={`${placeholder}`}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            className={`${formStyles.input} ${styles.inputWithIcon}`}
          />
          <div
            className={styles.addSymbolWrapper}
            onClick={() => handleAdd(currentInput)}
          >
            <Image src={addSymbol} alt="add" width={18} height={18} />
          </div>
        </div>
      )}
    </div>
  )
}

export default AddableField
