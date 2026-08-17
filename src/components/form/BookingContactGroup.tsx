"use client"

import type { BookingContact } from "@/interfaces/models/members"

import classnames from "classnames"
import { useState, useEffect } from "react"
import Image from "next/image"
import { guessContactType } from "@/lib/service"
import {
  bookingRegionValidator,
  bookingNameValidator,
  urlValidator,
} from "@/lib/validation/validators"
import { validateContact, ValidationError } from "@/lib/validation"
import { duplicateEntryError } from "@/lib/validation/errorMessages"

import InputError from "@/components/form/InputError"
import MaskedIcon from "@/components/shared/MaskedIcon"

import addSymbol from "../../../public/symbols/addSymbol.svg"
import addSymbolGrey from "../../../public/symbols/addSymbolGrey.svg"
import xSymbol from "../../../public/symbols/xSymbol.svg"
import xSymbolError from "../../../public/symbols/xSymbolError.svg"

import styles from "./BookingContactGroup.module.scss"
import formStyles from "./Form.module.scss"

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
  setFieldError?: (error: string | undefined) => void
  hasError?: boolean
}

type ContactState = "empty" | "ready" | "finalized"

const BookingContactGroup = ({
  value,
  onChange,
  maxFields,
  setFieldError,
  hasError = false,
}: Props) => {
  const [contacts, setContacts] = useState<BookingContact[]>(value)
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)
  const [lastEditedIndex, setLastEditedIndex] = useState<number | null>(null)
  const [fieldErrors, setFieldErrors] = useState<{
    [index: number]: { region?: string; name?: string; contact?: string }
  }>({})

  const [modifiedRows, setModifiedRows] = useState<{
    [index: number]: boolean
  }>({})

  // initialize with existing contacts or an empty group if no contacts exist yet
  useEffect(() => {
    let next: BookingContact[] =
      value.length === 0 ? [createEmptyContact()] : value
    // If prefilled and all complete, add exactly one empty group
    next = addEmptyGroup(next, focusedIndex)
    setContacts(next)
  }, [value, maxFields])

  const isEmpty = (contact: BookingContact): boolean =>
    !contact.region &&
    !contact.name &&
    !contact.email &&
    !contact.web_link &&
    !contact.phone

  const isComplete = (contact: BookingContact): boolean =>
    !!(contact.email || contact.web_link || contact.phone)

  const normalizeEmail = (val: string | null | undefined) =>
    (val ?? "").trim().toLowerCase()

  const normalizeWebLink = (val: string | null | undefined) => {
    const trimmed = (val ?? "").trim()
    if (!trimmed) {
      return ""
    }
    const parsed = urlValidator.safeParse(trimmed)
    return parsed.success ? parsed.data : trimmed.toLowerCase()
  }

  const normalizePhone = (val: string | null | undefined) =>
    (val ?? "").trim().replace(/\s+/g, " ")

  // Check only the contact value for duplicates (email / web link / phone).
  const getContactKey = (contact: BookingContact) => {
    const email = normalizeEmail(contact.email)
    if (email) {
      return `email:${email}`
    }
    const web = normalizeWebLink(contact.web_link)
    if (web) {
      return `web:${web}`
    }
    const phone = normalizePhone(contact.phone)
    if (phone) {
      return `phone:${phone}`
    }
    return ""
  }

  const isContactDuplicate = (list: BookingContact[], index: number) => {
    const key = getContactKey(list[index])
    if (!key) {
      return false
    }
    return list.some((c, i) => i !== index && getContactKey(c) === key)
  }

  const clearDuplicateError = (index: number) => {
    if (!fieldErrors[index]?.contact) {
      return
    }
    if (fieldErrors[index]?.contact !== duplicateEntryError) {
      return
    }

    const next = { ...fieldErrors }
    if (next[index]) {
      delete next[index].contact
      if (Object.keys(next[index]).length === 0) {
        delete next[index]
      }
    }
    setFieldErrors(next)
  }

  const setDuplicateError = (index: number) => {
    setFieldErrors((prev) => ({
      ...prev,
      [index]: { ...(prev[index] || {}), contact: duplicateEntryError },
    }))
  }

  const checkAndSetDuplicatesForIndex = (
    list: BookingContact[],
    index: number
  ) => {
    // Only show duplicate error on the row being edited (align with web links UX).
    if (lastEditedIndex !== index) {
      return
    }

    // Preserve other contact errors (e.g. invalid email/url) if present.
    if (
      fieldErrors[index]?.contact &&
      fieldErrors[index]?.contact !== duplicateEntryError
    ) {
      return
    }

    if (isContactDuplicate(list, index)) {
      setDuplicateError(index)
    } else {
      clearDuplicateError(index)
    }
  }

  const clearAllErrorsForIndex = (index: number) => {
    setFieldErrors((prev) => {
      if (!prev[index]) {
        return prev
      }
      const next = { ...prev }
      delete next[index]
      return next
    })
  }

  const getGroupState = (
    contact: BookingContact,
    index: number
  ): ContactState => {
    const complete = isComplete(contact)
    if (!complete) {
      return "empty"
    }

    if (modifiedRows[index]) {
      return "ready"
    }

    return "finalized"
  }

  const addEmptyGroup = (
    list: BookingContact[],
    activeIndex: number | null
  ): BookingContact[] => {
    if (list.length === 0) {
      return [createEmptyContact()]
    }
    const allFinalized = list.every(
      (c, i) => isComplete(c) && i !== activeIndex
    )
    const hasCapacity = list.length < maxFields
    const lastIsEmpty = isEmpty(list[list.length - 1])
    if (allFinalized && hasCapacity && !lastIsEmpty) {
      return [...list, createEmptyContact()]
    }
    return list
  }

  const handleContactChange = (
    index: number,
    field: keyof BookingContact,
    value: string
  ) => {
    const newContacts = [...contacts]
    // keep `region` and `name` as string (never null) to match parent state type
    newContacts[index] = { ...newContacts[index], [field]: value ?? "" }

    if (lastEditedIndex !== index) {
      // Clear any old "duplicate" marker when the user starts editing a different row.
      if (lastEditedIndex !== null) {
        clearDuplicateError(lastEditedIndex)
      }
      setLastEditedIndex(index)
    }

    setContacts(newContacts)
    onChange(newContacts.filter((c) => !isEmpty(c)))

    setModifiedRows((prev) => ({ ...prev, [index]: true }))

    // If a group is fully empty, don't keep any errors around for it.
    if (isEmpty(newContacts[index])) {
      clearAllErrorsForIndex(index)
      if (lastEditedIndex === index) {
        setLastEditedIndex(null)
      }
      return
    }

    checkAndSetDuplicatesForIndex(newContacts, index)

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
    const validator =
      field === "region" ? bookingRegionValidator : bookingNameValidator

    const result = validator.safeParse(value ?? "")

    if (!result.success) {
      const newErrors = { ...fieldErrors }
      if (!newErrors[index]) {
        newErrors[index] = {}
      }
      newErrors[index][field] = result.error.issues[0]?.message
      setFieldErrors(newErrors)
      return false
    }
    return true
  }

  const finalizeGroup = (index: number) => {
    const contact = contacts[index]
    const errors: { region?: string; name?: string; contact?: string } = {}

    const regionValid = validateBookingField(
      index,
      "region",
      contact.region || ""
    )
    if (!regionValid) {
      errors.region = fieldErrors[index]?.region
    }

    const nameValid = validateBookingField(index, "name", contact.name || "")
    if (!nameValid) {
      errors.name = fieldErrors[index]?.name
    }

    const result = validateContact(contact)
    if (result instanceof ValidationError) {
      errors.contact = result.message
    } else {
      const nextContacts = [...contacts]
      nextContacts[index] = { ...contact, ...result }
      setContacts(nextContacts)
    }

    const hasAnyError = Object.keys(errors).length > 0

    if (hasAnyError) {
      setFieldErrors((prev) => ({
        ...prev,
        [index]: errors,
      }))
      // Count the groups in error, including this one, so the message reads
      // singular for one group and plural for several.
      const otherGroupsWithErrors = Object.keys(fieldErrors).filter(
        (key) =>
          Number(key) !== index &&
          Object.keys(fieldErrors[Number(key)] ?? {}).length > 0
      ).length
      setFieldError?.(
        otherGroupsWithErrors > 0
          ? "please fix your booking contacts"
          : "please fix your booking contact"
      )
      return
    }

    setModifiedRows((prev) => {
      const next = { ...prev }
      delete next[index]
      return next
    })

    setFocusedIndex(null)
    const next = addEmptyGroup(contacts, null)
    setContacts(next)
    onChange(next.filter((c) => !isEmpty(c)))
  }

  const handleFieldBlur = (
    index: number,
    field: "region" | "name" | "contact"
  ) => {
    setFocusedIndex(null)
    const contact = contacts[index]

    // Accidental focus/blur on an empty row shouldn't create sticky errors.
    if (isEmpty(contact)) {
      clearAllErrorsForIndex(index)
      if (lastEditedIndex === index) {
        setLastEditedIndex(null)
      }
      return
    }

    if (field === "region" || field === "name") {
      validateBookingField(index, field, contact[field] || "")
    } else if (field === "contact") {
      const value = contact.email || contact.phone || contact.web_link || ""
      const result = validateContact({ ...contact, ...getContactFields(value) })
      if (result instanceof ValidationError) {
        setFieldErrors((prev) => ({
          ...prev,
          [index]: { ...(prev[index] || {}), contact: result.message },
        }))
      }
    }

    if (isComplete(contact)) {
      finalizeGroup(index)
    }
  }

  const handleContactFocus = (index: number) => {
    setFocusedIndex(index)

    // If the user focuses an empty row, clear any stale errors from previous interactions.
    if (isEmpty(contacts[index])) {
      clearAllErrorsForIndex(index)
      if (lastEditedIndex === index) {
        setLastEditedIndex(null)
      }
    }
  }

  const clearGroup = (index: number) => {
    // Reset the target group and normalize list to keep non-empty ones
    // Remove the target group and rebuild with a single trailing empty row
    const withoutTarget = contacts.filter((_, i) => i !== index)
    const nonEmpty = withoutTarget.filter((c) => !isEmpty(c))
    const next = addEmptyGroup(nonEmpty, focusedIndex)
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
      const newContacts = [...contacts]
      newContacts[index] = { ...newContacts[index], ...getContactFields(value) }
      setContacts(newContacts)
      onChange(newContacts.filter((c) => !isEmpty(c)))

      setModifiedRows((prev) => ({ ...prev, [index]: true }))

      if (lastEditedIndex !== index) {
        if (lastEditedIndex !== null) {
          clearDuplicateError(lastEditedIndex)
        }
        setLastEditedIndex(index)
      }

      checkAndSetDuplicatesForIndex(newContacts, index)

      // Clear only the contact error for this field
      if (fieldErrors[index]?.contact) {
        const newErrors = { ...fieldErrors }
        delete newErrors[index].contact
        if (Object.keys(newErrors[index]).length === 0) {
          delete newErrors[index]
        }
        setFieldErrors(newErrors)
      }
    }

    const groupHasError = (index: number) => !!fieldErrors[index]
  const unassignedError = hasError && Object.keys(fieldErrors).length === 0

  return (
    <div className={styles.bookingContactField}>
      {contacts.map((contact, index) => {
        const state = getGroupState(contact, index)
        const groupError =
          (groupHasError(index) || unassignedError) && !isEmpty(contact)

        const buttonDisabled = groupError && state === "ready"

        const buttonStateClass = classnames(styles.buttonWrapper, {
          [styles.ready]: !buttonDisabled && state === "ready",
          [styles.finalized]: state === "finalized",
          [styles.empty]: buttonDisabled || state === "empty",
        })

        const imageStateClass = classnames({
          [styles.ready]: !buttonDisabled && state === "ready",
          [styles.finalized]: state === "finalized",
          [styles.empty]: buttonDisabled || state === "empty",
        })

        return (
          <div
            key={index}
            className={classnames(styles.bookingContactGroup, {
              [styles.error]: groupError,
            })}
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
                  onBlur={() => handleFieldBlur(index, "region")}
                  className={classnames(
                    formStyles.input,
                    styles.bookingInput,
                    fieldErrors[index]?.region && formStyles.inputError
                  )}
                  placeholder="enter region or project"
                />
                {fieldErrors[index]?.region && (
                  <InputError error={fieldErrors[index]?.region} />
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
                  onBlur={() => handleFieldBlur(index, "name")}
                  className={classnames(
                    formStyles.input,
                    styles.bookingInput,
                    fieldErrors[index]?.name && formStyles.inputError
                  )}
                  placeholder="enter name of agent or agency"
                />
                {fieldErrors[index]?.name && (
                  <InputError error={fieldErrors[index]?.name} />
                )}
              </div>
              <div>
                <input
                  type="text"
                  value={
                    contact.email || contact.web_link || contact.phone || ""
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      finalizeGroup(index)
                    }
                  }}
                  onChange={getContactChangeHandler(index)}
                  onFocus={() => handleContactFocus(index)}
                  onBlur={() => handleFieldBlur(index, "contact")}
                  className={classnames(
                    formStyles.input,
                    styles.bookingInput,
                    fieldErrors[index]?.contact && formStyles.inputError
                  )}
                  placeholder="enter booking email, phone or web link*"
                />
                {fieldErrors[index]?.contact && (
                  <InputError error={fieldErrors[index]?.contact} />
                )}
              </div>
            </div>

            {/* Add/Clear button */}
            <div
              className={buttonStateClass}
              onMouseDown={(e) => {
                e.preventDefault()
                if (buttonDisabled) {
                  return
                }
                if (state === "ready") {
                  finalizeGroup(index)
                } else if (state === "finalized") {
                  clearGroup(index)
                }
              }}
            >
              {state === "finalized" && !groupError ? (
                <MaskedIcon
                  src={xSymbol}
                  alt="clear"
                  width={18}
                  height={18}
                  color="var(--fp-accent-text, #3bc0a3)"
                />
              ) : (
                <Image
                  src={
                    state === "finalized"
                      ? xSymbolError
                      : buttonDisabled || state === "empty"
                        ? addSymbolGrey
                        : addSymbol
                  }
                  alt={state === "finalized" ? "clear" : "add"}
                  className={imageStateClass}
                  width={18}
                  height={18}
                />
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default BookingContactGroup
