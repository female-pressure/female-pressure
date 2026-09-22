import { useEffect, useMemo, useRef, useState } from "react"
import type { ZodType } from "zod"

import type { BookingContact } from "@/interfaces/BookingContact"
import type { Member } from "@/interfaces/Member"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"
import type FormError from "@/interfaces/FormError"
import type { WebLink } from "@/interfaces/models/webLink"

import { deleteKey } from "@/lib/object"
import {
  aliasMatchesDisplayNameError,
  nonEmptyNameError,
} from "@/lib/validation/errorMessages"
import { memberProfileSettingsSchema } from "@/lib/validation/schemas"
import {
  normalizePhone,
  profileSettingsValidators as fieldValidators,
} from "@/lib/validation/validators"

import { useClickOutside } from "./useClickOutside"

interface Options {
  profile: Member
  maxCatalogLimits: MaxCatalogLimits
  /*
   * the one rule the two forms disagree about: a member editing herself always
   * needs a last name, an admin may leave a never-recorded one blank but not
   * clear an existing one. the rest of singleFieldValidators is shared.
   */
  lastNameValidator: ZodType
}

/*
 * The field-editing half of both profile forms: state, dropdowns and change
 * handlers that used to exist twice.
 *
 * The hook owns editing, each form owns submitting — they bind different
 * actions and word their messages differently, so everything touching the
 * action result stays in the form. setFormData and setErrors are returned so
 * those effects can still write here.
 */
function useProfileFormFields({
  profile,
  maxCatalogLimits,
  lastNameValidator,
}: Options) {
  const [formData, setFormData] = useState<Member>(profile)
  const [errors, setErrors] = useState<FormError>({})
  const [locationsOpen, setLocationsOpen] = useState(false)
  const [workFieldsOpen, setWorkFieldsOpen] = useState(false)
  const [genresOpen, setGenresOpen] = useState(false)
  const [selectedWorkFields, setSelectedWorkFields] = useState<string[]>(
    profile.workfields || []
  )
  const [selectedGenres, setSelectedGenres] = useState<string[]>(
    profile.genres || []
  )

  const aliasValidator = useMemo(() => {
    const trimmedDisplayName = profile.displayName?.trim() ?? ""
    const normalizedDisplayName = trimmedDisplayName.toLowerCase()
    return fieldValidators.alias
      .refine((value) => value.trim().toLowerCase() !== normalizedDisplayName, {
        message: aliasMatchesDisplayNameError,
      })
      .refine((value) => value.trim() !== "", { message: nonEmptyNameError })
  }, [profile.displayName])

  const locationRef = useRef<HTMLDivElement>(null)
  const workFieldsRef = useRef<HTMLDivElement>(null)
  const genresRef = useRef<HTMLDivElement>(null)

  useClickOutside(
    [locationRef, workFieldsRef, genresRef],
    [
      () => setLocationsOpen(false),
      () => setWorkFieldsOpen(false),
      () => setGenresOpen(false),
    ],
    [locationsOpen, workFieldsOpen, genresOpen]
  )

  const nullEmptyString = (value: string) => (value === "" ? null : value)

  const singleFieldValidators = {
    firstName: memberProfileSettingsSchema.shape.firstName,
    lastName: lastNameValidator,
    nickname: memberProfileSettingsSchema.shape.nickname,
    phone: memberProfileSettingsSchema.shape.phone,
  }

  const validateField = (name: string, value: string) => {
    const validator =
      singleFieldValidators[name as keyof typeof singleFieldValidators]
    if (!validator) {
      return
    }
    const result = validator.safeParse(value)
    setErrors((prev) =>
      result.success
        ? deleteKey(prev, name)
        : {
            ...prev,
            [name]: [result.error.issues[0]?.message || "invalid value"],
          }
    )
  }

  // a value already invalid when the page opened gets its message at once, so
  // the field carries the outline and not only the note by the save button —
  // the migrated profiles without a last name are the case
  useEffect(() => {
    Object.keys(singleFieldValidators).forEach((name) => {
      const value = formData[name as keyof typeof formData]
      validateField(name, typeof value === "string" ? value : "")
    })
    // runs once, on mount
  }, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target

    // a value landing in a field nobody is typing in was not typed [autofill,
    // a paste, an extension] and never gets a blur, so it is normalized and
    // checked here — otherwise it sits invalid and invisible
    const wasTyped = document.activeElement === e.target
    const stored = !wasTyped && name === "phone" ? normalizePhone(value) : value

    setFormData({ ...formData, [name]: nullEmptyString(stored) })

    if (!wasTyped) {
      validateField(name, stored)
      return
    }

    // while someone is typing, an error is cleared but not raised: a half-typed
    // value is not a mistake yet. blur decides.
    if (errors && errors[name]) {
      setErrors(deleteKey(errors, name))
    }
  }

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target

    if (name === "phone") {
      const normalized = normalizePhone(value)
      setFormData((prev) => ({
        ...prev,
        phone: nullEmptyString(normalized),
      }))
      validateField(name, normalized)
      return
    }

    validateField(name, value)
  }

  const setLocations = (locations: Array<{ geoId: string; name: string }>) => {
    setFormData({ ...formData, locations })
    if (errors) {
      setErrors(deleteKey(errors, "locations"))
    }
  }

  const setLinks = (links: WebLink[] | null) => {
    setFormData({ ...formData, links })
    setErrors((prev) => deleteKey(prev, "links"))
  }

  const removeLocation = (index: number) => {
    setFormData({
      ...formData,
      locations: (formData.locations ?? []).filter((_, i) => i !== index),
    })
    setErrors((prev) => deleteKey(prev, "locations"))
  }

  const handleWorkFieldSelect = (selected: string[]) => {
    const isAdding = selected.length > selectedWorkFields.length
    if (isAdding && selected.length > maxCatalogLimits.work_fields) {
      return
    }
    setSelectedWorkFields(selected)
    setFormData({ ...formData, workfields: selected })
    if (errors) {
      setErrors(deleteKey(errors, "workfields"))
    }
  }

  const handleGenreSelect = (selected: string[]) => {
    const isAdding = selected.length > selectedGenres.length
    if (isAdding && selected.length > maxCatalogLimits.genres) {
      return
    }
    setSelectedGenres(selected)
    setFormData({ ...formData, genres: selected })
    if (errors) {
      setErrors(deleteKey(errors, "genres"))
    }
  }

  const setBookingContacts = (booking: BookingContact[]) => {
    setFormData({ ...formData, booking })
    setErrors((prev) => deleteKey(prev, "booking"))
  }

  return {
    formData,
    setFormData,
    errors,
    setErrors,
    selectedWorkFields,
    selectedGenres,
    locationsOpen,
    setLocationsOpen,
    workFieldsOpen,
    setWorkFieldsOpen,
    genresOpen,
    setGenresOpen,
    locationRef,
    workFieldsRef,
    genresRef,
    aliasValidator,
    handleChange,
    handleBlur,
    setLocations,
    setLinks,
    removeLocation,
    handleWorkFieldSelect,
    handleGenreSelect,
    setBookingContacts,
  }
}

export { useProfileFormFields }
