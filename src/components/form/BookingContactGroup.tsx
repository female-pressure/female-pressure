"use client"

import type { BookingContact } from "@/interfaces/BookingContact"

import classnames from "classnames"
import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import {
  bookingRegionValidator,
  bookingNameValidator,
  normalizePhone,
  normalizeWebLink,
  optionalEmailAddressValidator,
  phoneValidator,
  urlKey,
  urlValidator,
} from "@/lib/validation/validators"
import {
  ambiguousEmailError,
  ambiguousPhoneNumberError,
  ambiguousUrlError,
  duplicateEntryError,
  invalidEmailError,
  invalidPhoneNumberError,
  invalidUrlError,
} from "@/lib/validation/errorMessages"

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
  webLink: null,
  phone: null,
})

const contactFields = ["email", "webLink", "phone"] as const
type ContactValueField = (typeof contactFields)[number]
type EditableField = "region" | "name" | ContactValueField

const missingContactError = "please enter a booking email, phone or web link"

const isContactValueField = (
  field: EditableField
): field is ContactValueField =>
  (contactFields as readonly string[]).includes(field)

const baseFields: Array<{ field: EditableField; placeholder: string }> = [
  { field: "region", placeholder: "enter region or project" },
  { field: "name", placeholder: "enter name of agent or agency" },
]

const contactFieldMeta: Array<{
  field: ContactValueField
  placeholder: string
  label: string
}> = [
  { field: "email", placeholder: "enter booking email", label: "email" },
  {
    field: "webLink",
    placeholder: "enter booking web link",
    label: "web link",
  },
  { field: "phone", placeholder: "enter booking phone number", label: "phone" },
]

// the fallback for an error that names no column: a domain violation names the
// domain only, so its message is the one thing that says which of the three
// kinds of value was refused. anything else - a client-side error, a reference
// code - places nothing and leaves the whole contact marked, as before.
const fieldByMessage: Record<string, ContactValueField> = {
  [ambiguousUrlError]: "webLink",
  [invalidUrlError]: "webLink",
  [ambiguousEmailError]: "email",
  [invalidEmailError]: "email",
  [ambiguousPhoneNumberError]: "phone",
  [invalidPhoneNumberError]: "phone",
}

const refusedFieldOf = (
  messages: string[] | undefined
): ContactValueField | undefined =>
  messages?.map((message) => fieldByMessage[message]).find(Boolean)

// the column the database named, where it named one, in the form's spelling.
// it is checked against the three rather than trusted: a column this group has
// no input for places nothing.
const refusedFieldOfColumn = (
  column: string | undefined
): ContactValueField | undefined => contactFields.find((f) => f === column)

const fieldKey = (index: number, field: EditableField) => `${index}:${field}`

type FieldErrors = {
  region?: string
  name?: string
  email?: string
  webLink?: string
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
  // what the save put on this field: a refused value is marked on the input
  // that carries it, in the contacts that have one
  groupErrors?: string[]
  // the column the database named for this field, where it named one
  refusedColumn?: string
}

type ContactState = "empty" | "ready" | "finalized"

const BookingContactGroup = ({
  value,
  onChange,
  maxFields,
  setFieldError,
  hasError = false,
  groupErrors,
  refusedColumn,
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

  // fields the user opened by hand on a group that has no value for them yet.
  // a field folds back to its button once focus leaves the group while it is
  // still empty.
  const [revealed, setRevealed] = useState<{
    [index: number]: Partial<Record<ContactValueField, boolean>>
  }>({})

  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({})
  // the ref mirrors the state so the group blur handler can see a reveal that
  // is still in flight: opening a field unmounts the button that had focus,
  // and the resulting blur must not fold the new field away again
  const pendingFocusRef = useRef<string | null>(null)
  const [pendingFocus, setPendingFocus] = useState<string | null>(null)

  useEffect(() => {
    if (!pendingFocus) {
      return
    }
    inputRefs.current[pendingFocus]?.focus()
    pendingFocusRef.current = null
    setPendingFocus(null)
  }, [pendingFocus])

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
    !contact.webLink &&
    !contact.phone

  const isComplete = (contact: BookingContact): boolean =>
    !!(contact.email || contact.webLink || contact.phone)

  const hasNoContactValue = (contact: BookingContact): boolean =>
    !contact.email && !contact.webLink && !contact.phone

  const hasRevealedContactField = (index: number): boolean =>
    contactFields.some((field) => revealed[index]?.[field])

  // a contact field is on screen when it holds a value, when the user opened
  // it, when it carries an error, and while the group has no contact value at
  // all and the "at least one" error is showing. email is additionally the
  // single ready-to-type field of a group that has no contact value yet —
  // until the user opens one of the other two, which is a clear enough
  // statement that they do not want the email field, so it steps aside and
  // offers itself as a button instead
  const isFieldVisible = (
    contact: BookingContact,
    index: number,
    field: ContactValueField
  ): boolean =>
    !!contact[field] ||
    !!revealed[index]?.[field] ||
    !!fieldErrors[index]?.[field] ||
    fieldErrors[index]?.contact === missingContactError ||
    (field === "email" &&
      hasNoContactValue(contact) &&
      !hasRevealedContactField(index))

  const revealField = (index: number, field: ContactValueField) => {
    const key = fieldKey(index, field)
    pendingFocusRef.current = key
    // the new field is the only one the group needs to remember: anything the
    // user actually filled stays on screen because it holds a value, and
    // anything they opened and left empty closes again. clicking through the
    // buttons therefore swaps one empty field for the next instead of piling
    // them up
    setRevealed((prev) => ({ ...prev, [index]: { [field]: true } }))
    setPendingFocus(key)
  }

  const renderRevealRow = (
    index: number,
    fields: Array<{ field: ContactValueField; label: string }>
  ) =>
    fields.length > 0 ? (
      <div className={styles.revealRow}>
        {fields.map(({ field, label }) => (
          <button
            key={field}
            type="button"
            className={styles.revealButton}
            // keep the focus where it is, so opening a field never moves the
            // row out from under the pointer
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => revealField(index, field)}
          >
            + {label}
          </button>
        ))}
      </div>
    ) : null

  // fold opened-but-empty fields back once focus leaves the whole group, so
  // moving between the fields of one group never makes them disappear
  const handleGroupBlur = (
    index: number,
    groupElement: HTMLElement,
    nextTarget: Element | null
  ) => {
    if (pendingFocusRef.current) {
      return
    }
    if (nextTarget && groupElement.contains(nextTarget)) {
      return
    }

    setRevealed((prev) => {
      const current = prev[index]
      if (!current) {
        return prev
      }
      const contact = contacts[index]
      const next: Partial<Record<ContactValueField, boolean>> = {}
      contactFields.forEach((field) => {
        if (current[field] && contact?.[field]) {
          next[field] = true
        }
      })
      if (Object.keys(next).length === Object.keys(current).length) {
        return prev
      }
      const updated = { ...prev }
      if (Object.keys(next).length === 0) {
        delete updated[index]
      } else {
        updated[index] = next
      }
      return updated
    })
  }

  const normalizeEmail = (val: string | null | undefined) =>
    (val ?? "").trim().toLowerCase()

  const phoneKey = (val: string | null | undefined) => normalizePhone(val ?? "")

  const getContactKey = (contact: BookingContact) => {
    const firstValue =
      urlKey(contact.webLink) ||
      normalizeEmail(contact.email) ||
      phoneKey(contact.phone)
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
      webLink: urlValidator,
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
          ? "please fix the booking contacts"
          : "please fix the booking contact"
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
    if (field === "webLink") {
      const typed = (list[index]?.webLink ?? "").trim()
      if (typed) {
        const normalized = normalizeWebLink(typed)
        if (normalized !== list[index]?.webLink) {
          list = list.map((c, i) =>
            i === index ? { ...c, webLink: normalized } : c
          )
          setContacts(list)
          onChange(list.filter((c) => !isEmpty(c)))
        }
      }
    }

    // same reasoning as the url above: show what will be stored. this one also
    // keeps the value inside what the fp_admin.tel domain accepts, so a stray
    // space does not turn into a constraint error on save.
    if (field === "phone") {
      const typed = list[index]?.phone ?? ""
      if (typed) {
        const normalized = normalizePhone(typed)
        if (normalized !== list[index]?.phone) {
          list = list.map((c, i) =>
            i === index ? { ...c, phone: normalized } : c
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

    // the surviving groups move up, so the revealed flags have to move with
    // them or they land on a different group
    const movedIndexes = new Map<number, number>()
    let position = 0
    contacts.forEach((contact, i) => {
      if (i === index || isEmpty(contact)) {
        return
      }
      movedIndexes.set(i, position)
      position += 1
    })
    setRevealed((prev) => {
      const updated: typeof prev = {}
      Object.entries(prev).forEach(([key, fields]) => {
        const movedTo = movedIndexes.get(Number(key))
        if (movedTo !== undefined) {
          updated[movedTo] = fields
        }
      })
      return updated
    })

    setContacts(next)
    onChange(next.filter((c) => !isEmpty(c)))
  }

  const groupHasError = (index: number) => !!fieldErrors[index]
  // the column is the better source: it says which kind was refused even when
  // the message is a reference code. the message is read only when there is none
  const refusedField =
    refusedFieldOfColumn(refusedColumn) ?? refusedFieldOf(groupErrors)
  // the refused value is marked where it sits, so the contacts keep their
  // ordinary look
  const unassignedError =
    hasError && Object.keys(fieldErrors).length === 0 && !refusedField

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

        const hiddenContactFields = contactFieldMeta.filter(
          ({ field }) => !isFieldVisible(contact, index, field)
        )
        const inputFields: Array<{
          field: EditableField
          placeholder: string
        }> = [
          ...baseFields,
          ...contactFieldMeta
            .filter(({ field }) => isFieldVisible(contact, index, field))
            .map(({ field, placeholder }) => ({
              field: field as EditableField,
              placeholder,
            })),
        ]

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
            onBlur={(event) =>
              handleGroupBlur(index, event.currentTarget, event.relatedTarget)
            }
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
                    ref={(element) => {
                      inputRefs.current[fieldKey(index, field)] = element
                    }}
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
                      if (field === "webLink") {
                        e.currentTarget.scrollLeft = 0
                      }
                      handleFieldBlur(index, field)
                    }}
                    className={classnames(
                      formStyles.input,
                      styles.bookingInput,
                      (fieldErrors[index]?.[field] ||
                        (field === refusedField && !!contact[field]) ||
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

            {/* the buttons for the contact fields that are not on screen sit
                in the foot of the group, on the same line as the add/clear
                square, so offering them costs the group no height */}
            {renderRevealRow(index, hiddenContactFields)}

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
