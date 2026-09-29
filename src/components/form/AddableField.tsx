"use client"

import React, { useEffect, useId, useState } from "react"
import Image from "next/image"
import classnames from "classnames"

import InputError, { invalidAria } from "@/components/form/InputError"
import MaskedIcon from "@/components/shared/MaskedIcon"
import SortableFieldList from "@/components/shared/SortableFieldList"
import DragHandle from "@/components/shared/DragHandle"
import { duplicateEntryError } from "@/lib/validation/errorMessages"

import clearSymbol from "../../../public/symbols/xSymbol.svg"
import addSymbol from "../../../public/symbols/addSymbol.svg"
import { makeId } from "@/lib/id"

import styles from "./AddableField.module.scss"
import formStyles from "./Form.module.scss"

interface AddableFieldProps {
  values: string[]
  onChange: (values: string[]) => void
  placeholder: string
  maxFields?: number
  hasError?: boolean
  refusedRow?: number
  onValidate?: (
    value: string,
    context?: { existingValues: string[] }
  ) => string | null
  fieldErrors?: (string | null)[]
  // the id of the message under the whole field, see fieldAria
  errorId?: string
}

interface AddableEntry {
  id: string
  value: string
}

const AddableField = ({
  values = [],
  onChange,
  placeholder,
  maxFields = 3,
  hasError,
  refusedRow,
  onValidate,
  fieldErrors = [],
  errorId,
}: AddableFieldProps) => {
  const messageId = useId()
  // a field-level error marks every row, unless the database named one
  const rowHasError = (index: number) =>
    !!hasError && (refusedRow === undefined || refusedRow === index)

  const [currentInput, setCurrentInput] = useState("")
  const [localErrors, setLocalErrors] = useState<(string | null)[]>([])
  const [currentInputError, setCurrentInputError] = useState<string | null>(
    null
  )
  const [lastEditedIndex, setLastEditedIndex] = useState<number | null>(null)

  // stable per-row ids for drag-and-drop, kept in lockstep with values
  const [ids, setIds] = useState<string[]>(() => values.map(() => makeId()))

  useEffect(() => {
    setIds((prev) =>
      prev.length === values.length
        ? prev
        : values.map((_, i) => prev[i] ?? makeId())
    )
  }, [values.length])

  const runValidation = (
    value: string,
    context?: { currentValues?: string[]; skipIndex?: number }
  ) => {
    const trimmedValue = value.trim()
    if (!trimmedValue) {
      return null
    }

    const { currentValues = values, skipIndex } = context || {}
    const normalizedExisting = currentValues
      .filter((_, i) => i !== skipIndex)
      .map((existingValue) => existingValue.trim().toLowerCase())
      .filter(Boolean)
    const normalizedValue = trimmedValue.toLowerCase()

    if (normalizedExisting.includes(normalizedValue)) {
      return duplicateEntryError
    }

    if (!onValidate) {
      return null
    }

    return onValidate(trimmedValue, {
      existingValues: currentValues
        .filter((_, i) => i !== skipIndex)
        .map((existingValue) => existingValue.trim()),
    })
  }

  useEffect(() => {
    const nextErrors = values.map((value, index) => {
      const error = runValidation(value, {
        currentValues: values,
        skipIndex: index,
      })
      // Only show duplicate error on the last edited field
      if (
        error === duplicateEntryError &&
        lastEditedIndex !== null &&
        index !== lastEditedIndex
      ) {
        return null
      }
      return error
    })
    setLocalErrors(nextErrors)
  }, [values, onValidate, lastEditedIndex])

  const handleAdd = (value: string) => {
    const trimmedValue = value.trim()
    if (!trimmedValue) {
      return
    }

    const error = runValidation(trimmedValue)
    if (error) {
      setCurrentInputError(error)
      return
    }

    setLastEditedIndex(null)
    setIds((prev) => [...prev, makeId()])
    onChange([...values, trimmedValue])
    setCurrentInput("")
    setCurrentInputError(null)
  }

  const handleChange = (index: number, value: string) => {
    const newValues = [...values]
    newValues[index] = value
    setLastEditedIndex(index)
    onChange(newValues)
  }

  const handleFieldBlur = (index: number, value: string) => {
    if (value.trim() === "") {
      handleRemove(index)
      return
    }

    setLastEditedIndex(index)
  }

  const handleRemove = (index: number) => {
    const newValues = values.filter((_, i) => i !== index)
    setIds((prev) => prev.filter((_, i) => i !== index))
    setLastEditedIndex(null)
    onChange(newValues)
  }

  const handleReorder = (reordered: AddableEntry[]) => {
    setLastEditedIndex(null)
    setIds(reordered.map((entry) => entry.id))
    onChange(reordered.map((entry) => entry.value))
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

  // Merge errors: use parent fieldErrors if present for that index, otherwise use localErrors
  const displayErrors = values.map((_, index) => {
    const parentError = fieldErrors[index]
    const localError = localErrors[index]
    return parentError || localError || null
  })

  const entries: AddableEntry[] = values.map((value, index) => ({
    id: ids[index] ?? `tmp-${index}`,
    value,
  }))

  return (
    <div className={styles.addableField}>
      {entries.length > 0 && (
        <SortableFieldList
          items={entries}
          getId={(entry) => entry.id}
          onReorder={handleReorder}
          layout="stack"
          renderItem={({ item, handleProps }) => {
            const index = entries.findIndex((entry) => entry.id === item.id)
            return (
              <>
                <DragHandle
                  {...handleProps}
                  marked={rowHasError(index) || !!displayErrors[index]}
                />
                <div className={styles.sortableRowContent}>
                  <div className={styles.addableInputGroup}>
                    <input
                      type="text"
                      value={item.value}
                      onChange={(e) => handleChange(index, e.target.value)}
                      onBlur={(e) => handleFieldBlur(index, e.target.value)}
                      placeholder={placeholder}
                      className={classnames(
                        formStyles.input,
                        styles.inputWithIcon,
                        (rowHasError(index) || displayErrors[index]) && [
                          formStyles.inputError,
                          formStyles.inputErrorInEntry,
                        ]
                      )}
                      {...invalidAria(
                        rowHasError(index) || !!displayErrors[index],
                        displayErrors[index] ? `${messageId}-${index}` : errorId
                      )}
                    />
                    <MaskedIcon
                      src={clearSymbol}
                      alt="clear"
                      width={18}
                      height={18}
                      onClick={() => handleRemove(index)}
                      color={
                        rowHasError(index) || displayErrors[index]
                          ? "#f82e65"
                          : "var(--fp-accent-text, #3bc0a3)"
                      }
                      className={styles.inputIcon}
                    />
                  </div>
                  {displayErrors[index] && (
                    <InputError
                      id={`${messageId}-${index}`}
                      error={displayErrors[index]}
                    />
                  )}
                </div>
              </>
            )
          }}
        />
      )}
      {canAddMore && (
        <div>
          <div className={styles.addableInputGroup}>
            <input
              type="text"
              value={currentInput}
              onChange={(e) => {
                setCurrentInput(e.target.value)
                // Clear error when typing
                if (currentInputError) {
                  setCurrentInputError(null)
                }
              }}
              placeholder={`${placeholder}`}
              onKeyDown={handleKeyDown}
              onBlur={handleBlur}
              className={classnames(
                formStyles.input,
                styles.inputWithIcon,
                currentInputError && formStyles.inputError
              )}
              {...invalidAria(!!currentInputError, `${messageId}-new`)}
            />
            <div
              className={classnames(styles.addSymbolWrapper, {
                [styles.errorState]: currentInputError,
              })}
              onClick={() => {
                // the entry cannot be added, so the button clears it instead
                if (currentInputError) {
                  setCurrentInput("")
                  setCurrentInputError(null)
                  return
                }
                handleAdd(currentInput)
              }}
            >
              <Image
                src={currentInputError ? clearSymbol : addSymbol}
                alt={currentInputError ? "clear" : "add"}
                width={18}
                height={18}
              />
            </div>
          </div>
          {currentInputError && (
            <InputError id={`${messageId}-new`} error={currentInputError} />
          )}
        </div>
      )}
    </div>
  )
}

export default AddableField
