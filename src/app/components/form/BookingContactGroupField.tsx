"use client"
import type { BookingContact } from "@/interfaces/models/members"

import React, { useState, useEffect } from "react"
import Image from "next/image"

import addSymbol from "../../../../public/symbols/addSymbol.svg"
import addSymbolGrey from "../../../../public/symbols/addSymbol-grey.svg"
import xSymbol from "../../../../public/symbols/xSymbol.svg"

import styles from "./BookingContactGroupField.module.scss"
import formStyles from "../../styles/form.module.scss"

// Local UI type to match `ProfileSettingsForm` state shape exactly
const createEmptyContact = (): BookingContact => ({
  region: "",
  name: "",
  email: null,
  web_link: null,
  phone: null,
})

interface BookingContactFieldProps {
  value: BookingContact[]
  onChange: (contacts: BookingContact[]) => void
  maxFields: number
}

type ContactState = "empty" | "ready" | "finalized"

const BookingContactField: React.FC<BookingContactFieldProps> = ({
  value,
  onChange,
  maxFields,
}) => {
  const [contacts, setContacts] = useState<BookingContact[]>(value)
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)

  // Initialize/sync with existing contacts and conditionally add a trailing empty group
  useEffect(() => {
    const initial = value.slice(0, maxFields)
    let next: BookingContact[] =
      initial.length === 0 ? [createEmptyContact()] : initial
    // If prefilled and all complete, add exactly one empty group
    next = AddEmptyGroup(next, focusedIndex)
    setContacts(next)
  }, [value, maxFields])

  const isEmpty = (contact: BookingContact): boolean =>
    !contact.region &&
    !contact.name &&
    !contact.email &&
    !contact.web_link &&
    !contact.phone

  const isComplete = (contact: BookingContact): boolean =>
    Boolean(
      contact.name && (contact.email || contact.web_link || contact.phone)
    )

  const getGroupState = (
    contact: BookingContact,
    index: number
  ): ContactState => {
    const complete = isComplete(contact)
    const focused = focusedIndex === index
    if (!complete) return "empty"
    if (focused) return "ready"
    return "finalized"
  }

  const AddEmptyGroup = (
    list: BookingContact[],
    activeIndex: number | null
  ): BookingContact[] => {
    const capped = list.slice(0, maxFields)
    if (capped.length === 0) return [createEmptyContact()]
    const allFinalized = capped.every(
      (c, i) => isComplete(c) && i !== activeIndex
    )
    const hasCapacity = capped.length < maxFields
    const lastIsEmpty = isEmpty(capped[capped.length - 1])
    if (allFinalized && hasCapacity && !lastIsEmpty) {
      return [...capped, createEmptyContact()]
    }
    return capped
  }

  const handleContactChange = (
    index: number,
    field: keyof BookingContact,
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

    setContacts(newContacts)
    onChange(newContacts.filter((c) => !isEmpty(c)))
  }

  const finalizeGroup = (index: number) => {
    const contact = contacts[index]
    const canBeFinalized = isComplete(contact)
    if (!canBeFinalized) {
      return
    }
    setFocusedIndex(null)
    const next = AddEmptyGroup(contacts, null)
    setContacts(next)
    onChange(next.filter((c) => !isEmpty(c)))
  }

  const handleContactBlur = (index: number) => {
    setFocusedIndex(null)
    const contact = contacts[index]

    // If this group is ready to finalize, ensure we have exactly one empty group
    if (isComplete(contact)) {
      finalizeGroup(index)
    }
  }

  const handleContactFocus = (index: number) => {
    setFocusedIndex(index)
  }

  const clearGroup = (index: number) => {
    // Reset the target group and normalize list to keep non-empty ones
    // Remove the target group and rebuild with a single trailing empty row
    const withoutTarget = contacts.filter((_, i) => i !== index)
    const nonEmpty = withoutTarget.filter((c) => !isEmpty(c))
    const next = AddEmptyGroup(nonEmpty, focusedIndex)
    setContacts(next)
    onChange(next.filter((c) => !isEmpty(c)))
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
    setContacts(newContacts)
    onChange(newContacts.filter((c) => !isEmpty(c)))
  }

  return (
    <div className={styles.bookingContactField}>
      {contacts.map((contact, index) => {
        const state = getGroupState(contact, index)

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
                      : "#e2ecea",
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
                src={
                  state === "finalized"
                    ? xSymbol
                    : state === "empty"
                      ? addSymbolGrey
                      : addSymbol
                }
                alt={state === "finalized" ? "clear" : "add"}
                width={20}
                height={20}
                style={{
                  filter:
                    state === "empty"
                      ? "none"
                      : state === "finalized"
                        ? "brightness(1)"
                        : "saturate(0) brightness(1.05)",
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
