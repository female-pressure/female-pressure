"use client"

import type { BookingContact } from "@/interfaces/BookingContact"

import classnames from "classnames"
import { useState, useEffect, useId, useRef } from "react"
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

import InputError, { invalidAria } from "@/components/form/InputError"
import ErrorMark from "@/components/form/ErrorMark"
import MaskedIcon from "@/components/shared/MaskedIcon"

import addSymbol from "../../../public/symbols/addSymbol.svg"
import addSymbolGrey from "../../../public/symbols/addSymbolGrey.svg"
import xSymbol from "../../../public/symbols/xSymbol.svg"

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

// a domain violation names no column, so its message is the one hint at which
// of the three values was refused. anything else marks the whole contact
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

// checked, not trusted: a column this group has no input for marks nothing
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
  // a refused value is marked on the input that carries it
  groupErrors?: string[]
  refusedColumn?: string
  // counted among the non-empty contacts, the only ones the form sends
  refusedRow?: number
  // the message under the whole field
  errorId?: string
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
  refusedRow,
  errorId,
}: Props) => {
  const messageId = useId()
  const [contacts, setContacts] = useState<BookingContact[]>(value)
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)
  const [lastEditedIndex, setLastEditedIndex] = useState<number | null>(null)
  const [fieldErrors, setFieldErrors] = useState<{
    [index: number]: FieldErrors
  }>({})

  const [modifiedRows, setModifiedRows] = useState<{
    [index: number]: boolean
  }>({})

  // fields opened by hand; an empty one folds back to its button once focus
  // leaves the group
  const [revealed, setRevealed] = useState<{
    [index: number]: Partial<Record<ContactValueField, boolean>>
  }>({})

  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({})
  // opening a field removes the button that had focus; that blur must not fold
  // the new field away again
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

  useEffect(() => {
    let next: BookingContact[] =
      value.length === 0 ? [createEmptyContact()] : value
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

  // email is the ready-to-type field of an empty group until another of the
  // three is opened: email is not wanted then, so it steps back to a button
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
    // only the new field is remembered, so clicking through the buttons swaps
    // one empty field for the next instead of piling them up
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
    // only on the row being edited, as in the web links field
    if (lastEditedIndex !== index) {
      return
    }

    // don't overwrite another group level error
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
      if (lastEditedIndex !== null) {
        clearDuplicateError(lastEditedIndex)
      }
      setLastEditedIndex(index)
    }

    setContacts(newContacts)
    onChange(newContacts.filter((c) => !isEmpty(c)))

    setModifiedRows((prev) => ({ ...prev, [index]: true }))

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
      // singular for one group in error, plural for several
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

    // normalized here so the field shows what will be stored. the rest of the
    // handler works from list: setContacts has not landed yet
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

    // as above; it also keeps a stray space from failing the db constraint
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

    // accidental focus/blur on an empty row shouldn't leave sticky errors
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

    if (isEmpty(contacts[index])) {
      clearAllErrorsForIndex(index)
      if (lastEditedIndex === index) {
        setLastEditedIndex(null)
      }
    }
  }

  const clearGroup = (index: number) => {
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
  // refused without a field or column: the contact is marked as a whole
  const unassignedError =
    hasError && Object.keys(fieldErrors).length === 0 && !refusedField
  // the form sends only the non-empty contacts, so the refused row counts those
  const isRefusedContact = (index: number) =>
    refusedRow === undefined ||
    (!isEmpty(contacts[index]) &&
      contacts.slice(0, index).filter((c) => !isEmpty(c)).length === refusedRow)

  return (
    <div className={styles.bookingContactField}>
      {contacts.map((contact, index) => {
        const state = getGroupState(contact, index)
        const groupError =
          (groupHasError(index) ||
            (unassignedError && isRefusedContact(index))) &&
          !isEmpty(contact)

        // a refused field alone marks only that field
        const wholeRefused =
          unassignedError && isRefusedContact(index) && !isEmpty(contact)

        const fieldMarked = (field: EditableField) =>
          !!(
            fieldErrors[index]?.[field] ||
            (field === refusedField &&
              !!contact[field] &&
              isRefusedContact(index)) ||
            (missingContact && isContactValueField(field))
          )
        const describedBy = (field: EditableField) =>
          fieldErrors[index]?.[field]
            ? `${messageId}-${index}-${field}`
            : missingContact && isContactValueField(field)
              ? `${messageId}-${index}-contact`
              : errorId

        const buttonDisabled = groupError && state === "ready"

        // the rule is about all three fields together, so all three are marked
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
              [styles.error]: wholeRefused,
            })}
            onBlur={(event) =>
              handleGroupBlur(index, event.currentTarget, event.relatedTarget)
            }
            style={{
              marginBottom: index < contacts.length - 1 ? "20px" : "10px",
            }}
          >
            {wholeRefused && <ErrorMark className={styles.mark} />}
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
                      wholeRefused && !!contact[field] && styles.filled,
                      fieldMarked(field) && formStyles.inputError
                    )}
                    placeholder={placeholder}
                    {...invalidAria(
                      fieldMarked(field) || wholeRefused,
                      describedBy(field)
                    )}
                  />
                  {fieldErrors[index]?.[field] && (
                    <InputError
                      id={`${messageId}-${index}-${field}`}
                      error={fieldErrors[index]?.[field]}
                    />
                  )}
                </div>
              ))}
              {fieldErrors[index]?.contact && (
                <InputError
                  id={`${messageId}-${index}-contact`}
                  error={fieldErrors[index]?.contact}
                />
              )}
            </div>

            {/* the buttons for the hidden fields share the line with the
                add/clear square, so offering them costs no height */}
            {renderRevealRow(index, hiddenContactFields)}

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
              {state === "finalized" ? (
                <MaskedIcon
                  src={xSymbol}
                  alt="clear"
                  width={18}
                  height={18}
                  color={
                    groupError
                      ? "var(--fp-error)"
                      : "var(--fp-accent-text, var(--fp-teal))"
                  }
                />
              ) : (
                <Image
                  src={
                    buttonDisabled || state === "empty"
                      ? addSymbolGrey
                      : addSymbol
                  }
                  alt="add"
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
