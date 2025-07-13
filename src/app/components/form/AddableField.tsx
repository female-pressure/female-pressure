"use client"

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
}

const AddableField = ({
  values = [],
  onChange,
  placeholder,
  maxFields = 3,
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
            className={`${formStyles.input} ${styles.inputWithIcon}`}
          />
          <Image
            src={clearSymbol}
            alt="clear"
            width={19}
            height={19}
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
            placeholder={`add ${placeholder}`}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            className={`${formStyles.input} ${styles.inputWithIcon}`}
          />
          <Image
            src={addSymbol}
            alt="add"
            width={18}
            height={18}
            className={styles.inputIcon}
            onClick={() => handleAdd(currentInput)}
          />
        </div>
      )}
    </div>
  )
}

export default AddableField
