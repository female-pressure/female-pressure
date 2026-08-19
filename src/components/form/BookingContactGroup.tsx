"use client"

import type { BookingContact } from "@/interfaces/models/members"

import classnames from "classnames"
import { useState, useEffect } from "react"
import Image from "next/image"
import {
  bookingRegionValidator,
  bookingNameValidator,
  normalizeUrlForStorage,
  optionalEmailAddressValidator,
  phoneValidator,
  urlValidator,
} from "@/lib/validation/validators"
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

const contactFields = ["email", "web_link", "phone"] as const
type ContactValueField = (typeof contactFields)[number]
type EditableField = "region" | "name" | ContactValueField

const missingContactError = "please enter a booking email, phone or web link"

const isContactValueField = (
  field: EditableField
): field is ContactValueField =>
  (contactFields as readonly string[]).includes(field)

type FieldErrors = {
  region?: string
  name?: string
  email?: string
  web_link?: string
  phone?: string
  // group level slot: duplicates and the "at least one value" rule
  contact?: string
}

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
    [index: number]: FieldErrors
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

  const getContactKey = (contact: BookingContact) => {
    const firstValue =
      normalizeWebLink(contact.web_link) ||
      normalizeEmail(contact.email) ||
      normalizePhone(contact.phone)
    if (!firstValue) {
      return ""
    }
    const name = (contact.name ?? "").trim().toLowerCase()
    const region = (contact.region ?? "").trim().toLowerCase()
    return `${name}|${firstValue}|${region}`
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

    // Preserve other group level errors (e.g. the missing value rule) if present.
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

  const clearFieldError = (index: number, field: keyof FieldErrors) => {
    setFieldErrors((prev) => {
      if (!prev[index]?.[field]) {
        return prev
      }
      const next = { ...prev, [index]: { ...prev[index] } }
      delete next[index][field]
      if (Object.keys(next[index]).length === 0) {
        delete next[index]
      }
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
    field: EditableField,
    value: string
  ) => {
    const newContacts = [...contacts]
    if (field === "region" || field === "name") {
      newContacts[index] = { ...newContacts[index], [field]: value ?? "" }
    } else {
      newContacts[index] = { ...newContacts[index], [field]: value || null }
    }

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

    clearFieldError(index, field)

    // typing any contact value satisfies the "at least one" rule again
    if (
      field !== "region" &&
      field !== "name" &&
      fieldErrors[index]?.contact === missingContactError
    ) {
      clearFieldError(index, "contact")
    }
  }

  const validateBookingField = (
    index: number,
    field: EditableField,
    value: string
  ): string | undefined => {
    // each contact field is optional on its own, so an empty one never errors
    if (field !== "region" && field !== "name" && value.trim() === "") {
      return undefined
    }

    const validators = {
      region: bookingRegionValidator,
      name: bookingNameValidator,
      email: optionalEmailAddressValidator,
      web_link: urlValidator,
      phone: phoneValidator,
    }

    const result = validators[field].safeParse(value ?? "")

    if (!result.success) {
      const message = result.error.issues[0]?.message
      setFieldErrors((prev) => ({
        ...prev,
        [index]: { ...(prev[index] || {}), [field]: message },
      }))
      return message
    }
    return undefined
  }

  const finalizeGroup = (index: number, list: BookingContact[] = contacts) => {
    const contact = list[index]
    const errors: FieldErrors = {}

    const fields: EditableField[] = ["region", "name", ...contactFields]
    fields.forEach((field) => {
      const message = validateBookingField(index, field, contact[field] || "")
      if (message) {
        errors[field] = message
      }
    })

    if (!isComplete(contact)) {
      errors.contact = missingContactError
    } else if (isContactDuplicate(list, index)) {
      errors.contact = duplicateEntryError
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
    const next = addEmptyGroup(list, null)
    setContacts(next)
    onChange(next.filter((c) => !isEmpty(c)))
  }

  const handleFieldBlur = (index: number, field: EditableField) => {
    setFocusedIndex(null)

    // the url is normalized when it is saved (host lowercased, trailing slash
    // on a bare domain). apply it here so the field shows what will be stored
    // rather than changing after the save. the rest of this handler works from
    // the updated list, since setContacts has not landed yet.
    let list = contacts
    if (field === "web_link") {
      const typed = (list[index]?.web_link ?? "").trim()
      if (typed) {
        const normalized = normalizeUrlForStorage(typed)
        if (normalized !== list[index]?.web_link) {
          list = list.map((c, i) =>
            i === index ? { ...c, web_link: normalized } : c
          )
          setContacts(list)
          onChange(list.filter((c) => !isEmpty(c)))
        }
      }
    }

    const contact = list[index]

    // Accidental focus/blur on an empty row shouldn't create sticky errors.
    if (isEmpty(contact)) {
      clearAllErrorsForIndex(index)
      if (lastEditedIndex === index) {
        setLastEditedIndex(null)
      }
      return
    }

    validateBookingField(index, field, contact[field] || "")

    if (isComplete(contact)) {
      finalizeGroup(index, list)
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

  const groupHasError = (index: number) => !!fieldErrors[index]
  const unassignedError = hasError && Object.keys(fieldErrors).length === 0

  const inputFields: Array<{ field: EditableField; placeholder: string }> = [
    { field: "region", placeholder: "enter region or project" },
    { field: "name", placeholder: "enter name of agent or agency" },
    { field: "email", placeholder: "enter email…" },
    { field: "web_link", placeholder: "…and/or web link…" },
    {
      field: "phone",
      placeholder: "…and/or phone number of booking contact *",
    },
  ]

  return (
    <div className={styles.bookingContactField}>
      {contacts.map((contact, index) => {
        const state = getGroupState(contact, index)
        const groupError =
          (groupHasError(index) || unassignedError) && !isEmpty(contact)

        const buttonDisabled = groupError && state === "ready"

        // the group has no contact value at all: the rule is about all three
        // fields together, so all three are marked
        const missingContact =
          fieldErrors[index]?.contact === missingContactError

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
              {inputFields.map(({ field, placeholder }) => (
                <div key={field}>
                  <input
                    type="text"
                    value={contact[field] || ""}
                    onChange={(e) =>
                      handleContactChange(index, field, e.target.value)
                    }
                    onFocus={() => handleContactFocus(index)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        finalizeGroup(index)
                      }
                    }}
                    onBlur={(e) => {
                      if (field === "web_link") {
                        e.currentTarget.scrollLeft = 0
                      }
                      handleFieldBlur(index, field)
                    }}
                    className={classnames(
                      formStyles.input,
                      styles.bookingInput,
                      (fieldErrors[index]?.[field] ||
                        (missingContact && isContactValueField(field))) &&
                        formStyles.inputError
                    )}
                    placeholder={placeholder}
                  />
                  {fieldErrors[index]?.[field] && (
                    <InputError error={fieldErrors[index]?.[field]} />
                  )}
                </div>
              ))}
              {fieldErrors[index]?.contact && (
                <InputError error={fieldErrors[index]?.contact} />
              )}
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
