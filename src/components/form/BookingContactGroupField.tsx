"use client"

import type { BookingContact } from "@/interfaces/models/members"

import React, { useState, useEffect } from "react"
import Image from "next/image"
import { fieldValidators } from "@/lib/zod"
import { guessContactType } from "../../lib/service"
import { validateContact, ValidationError } from "../../lib/validation"

import addSymbol from "../../../public/symbols/addSymbol.svg"
import addSymbolGrey from "../../../public/symbols/addSymbolGrey.svg"
import xSymbol from "../../../public/symbols/xSymbol.svg"

import styles from "./BookingContactGroupField.module.scss"
import formStyles from "./Form.module.scss"

// Local UI type to match `ProfileSettingsForm` state shape exactly
const createEmptyContact = (): BookingContact => ({
  region: "",
  name: "",
  email: null,
  web_link: null,
  phone: null,
})

interface Props {
  value: BookingContact[]
  onChange: (contacts: BookingContact[]) => void
  maxFields: number
}

type ContactState = "empty" | "ready" | "finalized"

const BookingContactField = ({ value, onChange, maxFields }: Props) => {
  const [contacts, setContacts] = useState<BookingContact[]>(value)
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)
  const [fieldErrors, setFieldErrors] = useState<{
    [index: number]: { region?: string; name?: string; contact?: string }
  }>({})

  // initialize with existing contacts or an empty group if no contacts
  // exist yet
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
    !!(contact.name && (contact.email || contact.web_link || contact.phone))

  const getGroupState = (
    contact: BookingContact,
    index: number
  ): ContactState => {
    const complete = isComplete(contact)
    const focused = focusedIndex === index
    if (!complete) {
      return "empty"
    }
    if (focused) {
      return "ready"
    }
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
    // keep `region` and `name` as string (never null) to match parent state type
    newContacts[index] = { ...newContacts[index], [field]: value ?? "" }

    setContacts(newContacts)
    onChange(newContacts.filter((c) => !isEmpty(c)))

    // Clear field error when typing (only for region and name fields)
    if (
      (field === "region" || field === "name") &&
      fieldErrors[index]?.[field]
    ) {
      const newErrors = { ...fieldErrors }
      if (newErrors[index]) {
        delete newErrors[index][field]
        if (Object.keys(newErrors[index]).length === 0) {
          delete newErrors[index]
        }
      }
      setFieldErrors(newErrors)
    }
  }

  const validateBookingField = (
    index: number,
    field: "region" | "name",
    value: string
  ): boolean => {
    // Use grouped validators
    const validator =
      field === "region"
        ? fieldValidators.bookingRegion
        : fieldValidators.bookingName
    const result = validator.safeParse(value || null)

    if (!result.success) {
      const newErrors = { ...fieldErrors }
      if (!newErrors[index]) newErrors[index] = {}
      newErrors[index][field] =
        result.error.issues[0]?.message || "Invalid value"
      setFieldErrors(newErrors)
      return false
    }
    return true
  }

  const finalizeGroup = (index: number) => {
    const contact = contacts[index]
    const canBeFinalized = isComplete(contact)
    if (!canBeFinalized) {
      return
    }

    // Validate region and name before finalizing
    const regionValid = validateBookingField(
      index,
      "region",
      contact.region || ""
    )
    const nameValid = validateBookingField(index, "name", contact.name)

    if (!regionValid || !nameValid) {
      return // Don't finalize if validation fails
    }

    const result = validateContact(contact)
    if (result instanceof ValidationError) {
      setFieldErrors({
        ...fieldErrors,
        [index]: { ...fieldErrors[index], contact: result.message },
      })
      return
    }
    contacts[index] = { ...contact, ...result }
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

  const getContactFields = (value: string) => {
    const type = guessContactType(value)
    switch (type) {
      case "email":
        return { email: value, phone: null, web_link: null }
      case "phone":
        return { email: null, phone: value, web_link: null }
      default:
        return { email: null, phone: null, web_link: value }
    }
  }

  const getContactChangeHandler =
    (index: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value
      contacts[index] = { ...contacts[index], ...getContactFields(value) }
      setContacts(contacts)
      onChange(contacts.filter((c) => !isEmpty(c)))
      setFieldErrors({
        ...fieldErrors,
        [index]: { ...fieldErrors[index], contact: undefined },
      })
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
              <div>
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
                  onBlur={(e) => {
                    validateBookingField(index, "region", e.target.value)
                    handleContactBlur(index)
                  }}
                  className={`${formStyles.input} ${styles.bookingInput} ${fieldErrors[index]?.region ? formStyles.inputError : ""}`}
                  placeholder="insert region or project"
                />
                {fieldErrors[index]?.region && (
                  <p
                    style={{
                      color: "#f82e65",
                      fontSize: "14px",
                      marginTop: "5px",
                    }}
                  >
                    {fieldErrors[index].region}
                  </p>
                )}
              </div>
              <div>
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
                  onBlur={(e) => {
                    validateBookingField(index, "name", e.target.value)
                    handleContactBlur(index)
                  }}
                  className={`${formStyles.input} ${styles.bookingInput} ${fieldErrors[index]?.name ? formStyles.inputError : ""}`}
                  placeholder="insert name of agent or agency*"
                />
                {fieldErrors[index]?.name && (
                  <p
                    style={{
                      color: "#f82e65",
                      fontSize: "14px",
                      marginTop: "5px",
                    }}
                  >
                    {fieldErrors[index].name}
                  </p>
                )}
              </div>
              <input
                type="text"
                value={contact.email || contact.web_link || contact.phone || ""}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    finalizeGroup(index)
                  }
                }}
                onChange={getContactChangeHandler(index)}
                onFocus={() => handleContactFocus(index)}
                onBlur={() => handleContactBlur(index)}
                className={`${formStyles.input} ${styles.bookingInput}`}
                placeholder="insert booking email, phone or web link*"
              />
              {fieldErrors[index]?.contact && (
                <p className={formStyles.error}>{fieldErrors[index].contact}</p>
              )}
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
                width={18}
                height={18}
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
