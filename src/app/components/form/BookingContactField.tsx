"use client"

import React, { useState, useEffect } from "react"
import Image from "next/image"

import addSymbol from "../../../../public/symbols/addSymbol.svg"
import xSymbol from "../../../../public/symbols/xSymbol.svg"

import styles from "./BookingContactField.module.scss"
import formStyles from "../../styles/form.module.scss"

// Local UI type to match `ProfileSettingsForm` state shape exactly
type Contact = {
  region: string
  name: string
  email: string | null
  web_link: string | null
  phone: string | null
}

const createEmptyContact = (): Contact => ({
  region: "",
  name: "",
  email: null,
  web_link: null,
  phone: null,
})

interface BookingContactFieldProps {
  value: Contact[]
  onChange: (contacts: Contact[]) => void
  maxContacts: number
}

type ContactState = "empty" | "ready" | "finalized"

const BookingContactField: React.FC<BookingContactFieldProps> = ({
  value,
  onChange,
  maxContacts,
}) => {
  const [contacts, setContacts] = useState<Contact[]>(value)
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)

  // Initialize with existing contacts and ensure exactly one empty group if space remains
  useEffect(() => {
    const initial = value && value.length > 0 ? value : [createEmptyContact()]
    setContacts(ensureOneEmptyGroup(initial))
  }, [value])

  // Ensure exactly one empty group exists
  const isEmptyGroup = (contact: Contact): boolean =>
    !contact.region &&
    !contact.name &&
    !contact.email &&
    !contact.web_link &&
    !contact.phone

  const sanitizeEmptyGroups = (currentContacts: Contact[]): Contact[] => {
    // Keep at most one empty group, do not add if none
    let emptyKept = false
    return currentContacts.filter((c) => {
      if (!isEmptyGroup(c)) return true
      if (!emptyKept) {
        emptyKept = true
        return true
      }
      return false
    })
  }

  const ensureOneEmptyGroup = (currentContacts: Contact[]): Contact[] => {
    // If no groups at all, create one empty group
    if (currentContacts.length === 0) {
      return [createEmptyContact()]
    }
    const hasFinalizedGroup = currentContacts.some((contact, i) => {
      const hasRequired =
        contact.name && (contact.email || contact.web_link || contact.phone)
      const isFocused = focusedIndex === i
      return Boolean(hasRequired) && !isFocused
    })
    const emptyGroups = currentContacts.filter(isEmptyGroup)

    // Add exactly one empty group ONLY if we already have at least one finalized group
    if (
      emptyGroups.length === 0 &&
      hasFinalizedGroup &&
      currentContacts.length < maxContacts
    ) {
      return [...currentContacts, createEmptyContact()]
    }

    // If we have more than one empty group, keep only the first one
    if (emptyGroups.length > 1) {
      return sanitizeEmptyGroups(currentContacts)
    }

    return currentContacts
  }

  const getContactState = (contact: Contact, index: number): ContactState => {
    const hasRequiredFields =
      contact.name && (contact.email || contact.web_link || contact.phone)
    const isFocused = focusedIndex === index

    if (!hasRequiredFields) return "empty"
    if (isFocused) return "ready"
    return "finalized"
  }

  const handleContactChange = (
    index: number,
    field: keyof Contact,
    value: string
  ) => {
    const newContacts = [...contacts]
    // Keep `region` and `name` as string (never null) to match parent state type
    const processedValue =
      field === "region" || field === "name"
        ? value
        : value === ""
          ? null
          : value
    newContacts[index] = { ...newContacts[index], [field]: processedValue }

    const sanitized = sanitizeEmptyGroups(newContacts)
    setContacts(sanitized)
    onChange(sanitized)
  }

  const finalizeGroup = (index: number) => {
    const contact = contacts[index]
    const canBeFinalized =
      contact.name && (contact.email || contact.web_link || contact.phone)
    if (!canBeFinalized) {
      return
    }
    // Build next state without relying on focusedIndex change timing
    const current = sanitizeEmptyGroups(contacts)
    const hasEmpty = current.some(isEmptyGroup)
    let next = current
    if (!hasEmpty && current.length < maxContacts) {
      next = [...current, createEmptyContact()]
    }
    setFocusedIndex(null)
    setContacts(next)
    onChange(next)
  }

  const handleContactBlur = (index: number) => {
    setFocusedIndex(null)
    const contact = contacts[index]

    // If this group is ready to finalize, ensure we have exactly one empty group
    if (contact.name && (contact.email || contact.web_link || contact.phone)) {
      finalizeGroup(index)
    }
  }

  const handleContactFocus = (index: number) => {
    setFocusedIndex(index)
  }

  const clearGroup = (index: number) => {
    // Reset the target group and normalize list to keep non-empty ones
    const newContacts = [...contacts]
    newContacts[index] = createEmptyContact()
    const nonEmpty = newContacts.filter((c) => !isEmptyGroup(c))
    let next: Contact[]
    if (nonEmpty.length === 0) {
      next = [createEmptyContact()]
    } else if (nonEmpty.length < maxContacts) {
      next = [...nonEmpty, createEmptyContact()]
    } else {
      next = nonEmpty
    }
    setContacts(next)
    onChange(next)
  }

  const setExclusiveContactChannel = (
    index: number,
    field: "email" | "web_link" | "phone",
    value: string
  ) => {
    const newContacts = [...contacts]
    const base = {
      ...newContacts[index],
      email: null,
      web_link: null,
      phone: null,
    }
    const processedValue = value === "" ? null : value
    newContacts[index] = { ...base, [field]: processedValue }
    const sanitized = sanitizeEmptyGroups(newContacts)
    setContacts(sanitized)
    onChange(sanitized)
  }

  return (
    <div className={styles.bookingContactField}>
      {contacts.map((contact, index) => {
        const state = getContactState(contact, index)

        return (
          <div
            key={index}
            className={styles.bookingContactGroup}
            style={{
              marginBottom: index < contacts.length - 1 ? "20px" : "10px",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <input
                type="text"
                value={contact.region || ""}
                onChange={(e) =>
                  handleContactChange(index, "region", e.target.value)
                }
                onFocus={() => handleContactFocus(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    finalizeGroup(index)
                  }
                }}
                onBlur={() => handleContactBlur(index)}
                className={`${formStyles.input} ${styles.bookingInput}`}
                placeholder="insert region or project"
              />
              <input
                type="text"
                value={contact.name || ""}
                onChange={(e) =>
                  handleContactChange(index, "name", e.target.value)
                }
                onFocus={() => handleContactFocus(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    finalizeGroup(index)
                  }
                }}
                onBlur={() => handleContactBlur(index)}
                className={`${formStyles.input} ${styles.bookingInput}`}
                placeholder="insert name of agent or agency*"
              />
              <input
                type="text"
                value={contact.email || contact.web_link || contact.phone || ""}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    finalizeGroup(index)
                  }
                }}
                onChange={(e) => {
                  // Determine which field to update based on input content
                  const value = e.target.value
                  if (value.includes("@")) {
                    setExclusiveContactChannel(index, "email", value)
                  } else if (value.includes("http") || value.includes("www")) {
                    setExclusiveContactChannel(index, "web_link", value)
                  } else if (value.match(/^[\+]?[0-9\s\-\(\)]+$/)) {
                    setExclusiveContactChannel(index, "phone", value)
                  } else {
                    // Default to email if unclear
                    setExclusiveContactChannel(index, "email", value)
                  }
                }}
                onFocus={() => handleContactFocus(index)}
                onBlur={() => handleContactBlur(index)}
                className={`${formStyles.input} ${styles.bookingInput}`}
                placeholder="insert booking email, phone or web link*"
              />
            </div>

            {/* Add/Clear button */}
            <div
              style={{
                position: "absolute",
                bottom: "0px",
                right: "0px",
                height: "40px",
                width: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor:
                  state === "finalized"
                    ? "transparent"
                    : state === "ready"
                      ? "#00ffc5"
                      : "#D9D9D9",
                cursor:
                  state === "ready" || state === "finalized"
                    ? "pointer"
                    : "default",
              }}
              onMouseDown={(e) => {
                e.preventDefault()
                if (state === "ready") {
                  finalizeGroup(index)
                } else if (state === "finalized") {
                  clearGroup(index)
                }
              }}
            >
              <Image
                src={state === "finalized" ? xSymbol : addSymbol}
                alt={state === "finalized" ? "clear" : "add"}
                width={20}
                height={20}
                style={{
                  filter:
                    state === "finalized" ? "brightness(1)" : "brightness(0)",
                }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default BookingContactField
