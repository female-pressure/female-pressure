"use client"

import type { BookingContact, Member } from "@/interfaces/models/members"
import type { WorkFields, Genres } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"
import type DiscloseLevel from "@/interfaces/DiscloseLevel"
import type FormError from "@/interfaces/FormError"

import classnames from "classnames"
import { startTransition, useState, useEffect, useRef, useMemo } from "react"
import React from "react"

import { deleteKey } from "@/lib/object"
import {
  aliasMatchesDisplayNameError,
  invalidUrlError,
  nonEmptyNameError,
} from "@/lib/validation/errorMessages"
import {
  memberProfileSettingsSchema,
  adminOnlyProfileSettingsSchema,
} from "@/lib/validation/schemas"
import { fieldLabel } from "@/lib/validation/fieldLabels"
import {
  normalizePhone,
  profileSettingsValidators as fieldValidators,
  urlKey,
} from "../../../lib/validation/validators"

import { useResettableActionState } from "@/hooks/action"
import { useClickOutside } from "@/hooks/useClickOutside"
import { update } from "./actions"

import AddableField from "@/components/form/AddableField"
import AffiliationGroupField from "@/components/form/AffiliationGroupField"
import BookingContactGroup from "@/components/form/BookingContactGroup"
import CharacterCounter from "@/components/form/CharacterCounter"
import CustomSelect from "@/components/form/CustomSelect"
import LocationsField from "@/components/form/LocationsField"
import WorkFieldsAndGenresField from "@/components/form/WorkfieldsAndGenresField"
import FlashMessage from "@/components/shared/FlashMessage"
import InfoBubble from "@/components/shared/InfoBubble"
import InputError from "@/components/form/InputError"
import ProfileUrlCopy from "@/components/shared/ProfileUrlCopy"
import SubmitButton from "@/components/form/SubmitButton"
import WebLinkGroupField from "@/components/form/WebLinkGroupField"
import PrivacySelector from "./PrivacySelector"

import styles from "@/components/form/Form.module.scss"
import flashStyles from "@/components/shared/FlashMessage.module.scss"
import profileStyles from "./ProfileSettingsForm.module.scss"
import type { WebLink } from "@/interfaces/models/webLink"

type FormState = "success" | "validation-error" | "backend-error" | null

interface ProfileSettingsFormProps {
  profile: Member
  availableGenres: Genres
  availablePronouns: string[]
  availableWorkFields: WorkFields
  maxCatalogLimits: MaxCatalogLimits
  isLocked?: boolean
}

const ProfileSettingsForm = ({
  profile,
  availableGenres,
  availablePronouns,
  availableWorkFields,
  maxCatalogLimits,
  isLocked = false,
}: ProfileSettingsFormProps) => {
  const isAdminOnly = profile.member_status === "admin_only"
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
  const [formState, setFormState] = useState<FormState>(null)
  const [flashMessage, setFlashMessage] = useState<{
    message: string
    variant: "error" | "success"
  } | null>(null)

  const aliasValidator = useMemo(() => {
    const trimmedDisplayName = profile.display_name?.trim() ?? ""
    const normalizedDisplayName = trimmedDisplayName.toLowerCase()
    return fieldValidators.alias
      .refine((value) => value.trim().toLowerCase() !== normalizedDisplayName, {
        message: aliasMatchesDisplayNameError,
      })
      .refine((value) => value.trim() !== "", { message: nonEmptyNameError })
  }, [profile.display_name])

  const updateWithAdditionalData = update.bind(null, formData)
  const [state, formAction, isFormPending, resetForm] =
    useResettableActionState(updateWithAdditionalData, {
      error: undefined,
      errors: undefined,
      success: false,
      profile,
    })

  const locationRef = useRef<HTMLDivElement>(null)
  const workFieldsRef = useRef<HTMLDivElement>(null)
  const genresRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    startTransition(resetForm)
  }, [])

  useEffect(() => {
    switch (formState) {
      case "success":
        setFlashMessage({
          message: "profile updated successfully",
          variant: "success",
        })
        break
      case "validation-error":
        setFlashMessage({
          message: "there were some errors with your form",
          variant: "error",
        })
        break
      case "backend-error":
        setFlashMessage({
          message:
            state.error === undefined
              ? "error updating your profile"
              : typeof state.error === "string"
                ? state.error
                : state.error.join(", "),
          variant: "error",
        })
        break
      default:
        setFlashMessage(null)
    }
  }, [formState])

  useEffect(() => {
    setFormState(
      state.errors
        ? "validation-error"
        : state.error
          ? "backend-error"
          : state.success
            ? "success"
            : null
    )
  }, [state])

  useEffect(() => {
    if (state.success) {
      setFormData((prev) => ({ ...prev, ...state.profile }))
    }
  }, [state])

  useEffect(() => {
    if (state.errors) {
      setErrors(state.errors)
    }
  }, [JSON.stringify(state.errors)])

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
    first_name: memberProfileSettingsSchema.shape.first_name,
    last_name: memberProfileSettingsSchema.shape.last_name,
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

  // a value that was already invalid when the page opened gets its message
  // straight away, so the field itself carries the outline and the explanation
  // instead of only the warning at the top. members migrated from the legacy
  // site with no last name are the case this exists for.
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

    // a value that lands in a field nobody is typing in was not typed: browser
    // autofill, a paste into an unfocused field, an extension. it never gets a
    // blur, so it has to be normalized and checked here. otherwise it sits in
    // state invalid and invisible, and the save button stays off with nothing
    // on the page to explain why.
    const wasTyped = document.activeElement === e.target
    const stored = !wasTyped && name === "phone" ? normalizePhone(value) : value

    setFormData({ ...formData, [name]: nullEmptyString(stored) })

    if (!wasTyped) {
      validateField(name, stored)
      return
    }

    // while the member is typing, an error is cleared but not raised: a
    // half-typed value is not a mistake yet. blur decides.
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

  const handleDiscloseChange = async (name: string, value: DiscloseLevel) => {
    const result = await fetch("/api/member/set-disclose-level", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, value }),
    })
    if (result.ok) {
      const reply = await result.json()
      if (reply.success) {
        setFormData({
          ...formData,
          disclose: { ...formData.disclose, [name]: value },
        })
      } else {
        setErrors({ [name]: reply.error })
      }
    } else {
      setFormState("backend-error")
    }
  }

  const setLocations = (locations: Array<{ geo_id: string; name: string }>) => {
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
      locations: formData.locations.filter((_, i) => i !== index),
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

  // which fields fail the schema, so the note above the save button can name
  // them. a value nobody ever focuses (a legacy profile with no last name, a
  // number left behind by browser autofill) is otherwise invisible: the button
  // simply stays off with nothing on the page to explain it.
  const invalidFields = useMemo(() => {
    const schema = isAdminOnly
      ? adminOnlyProfileSettingsSchema
      : memberProfileSettingsSchema
    const result = schema.safeParse(formData)
    const fields = result.success
      ? []
      : [...new Set(result.error.issues.map((issue) => String(issue.path[0])))]
    if (
      !(formData.aliases || []).every(
        (a) => aliasValidator.safeParse(a).success
      )
    ) {
      fields.push("aliases")
    }
    return fields
  }, [formData, isAdminOnly])

  const isFormValid = invalidFields.length === 0

  // what was already invalid when the page opened. useState's initialiser runs
  // on the first render only, so this captures the loaded profile.
  const [invalidOnLoad] = useState(() => invalidFields)

  // the warning at the top is about the state the profile arrived in, so a
  // field the member breaks while editing must never raise it: the banner sits
  // above everything and would shove the page down mid-keystroke. that case
  // gets the inline error on blur and the note above the save button instead.
  // a field fixed during the session drops out of here, so the banner clears.
  const loadProblems = invalidFields.filter((field) =>
    invalidOnLoad.includes(field)
  )

  // Check if form data has changed from initial state
  const hasFormChanged = useMemo(() => {
    // Compare only the fields that are editable in the form
    const fieldsToCompare: (keyof Member)[] = [
      "first_name",
      "last_name",
      "nickname",
      "pronouns",
      "blurb",
      "aliases",
      "affiliations",
      "bands",
      "locations",
      "workfields",
      "genres",
      "booking",
      "links",
      "phone",
      "disclose",
    ]

    // the database returns null for an empty list and for an unset text
    // field, while the form holds [] or "". treat those as equal, or filling
    // a field and clearing it again leaves the form dirty.
    const normalize = (value: unknown) =>
      value === null ||
      value === undefined ||
      value === "" ||
      (Array.isArray(value) && value.length === 0)
        ? null
        : value

    for (const field of fieldsToCompare) {
      const currentValue = normalize(formData[field])
      const initialValue = normalize(
        state.profile ? state.profile[field] : profile[field]
      )

      if (JSON.stringify(currentValue) !== JSON.stringify(initialValue)) {
        return true
      }
    }

    return false
  }, [JSON.stringify(formData), JSON.stringify(state.profile), profile])

  // the database refuses a repeated affiliation name, affiliation url, web
  // link or booking contact. mirror those rules here so the save button stays
  // off rather than the save failing on a constraint.
  //
  // the groups that collide, not just whether any do: a duplicate is not a
  // schema failure, so it never reaches invalidFields, and naming the group
  // here is what keeps the note below the button from going silent.
  const duplicateFields = useMemo(() => {
    const repeats = (list: string[]) => {
      const kept = list.filter(Boolean)
      return new Set(kept).size !== kept.length
    }

    const affiliations = formData.affiliations ?? []
    const fields: string[] = []

    if (
      repeats(affiliations.map((a) => a.name.trim().toLowerCase())) ||
      repeats(affiliations.map((a) => urlKey(a.url)))
    ) {
      fields.push("affiliations")
    }

    if (repeats((formData.links ?? []).map((l) => urlKey(l.url)))) {
      fields.push("links")
    }

    if (
      repeats(
        (formData.booking ?? []).map((c) => {
          const value =
            urlKey(c.web_link) ||
            (c.email ?? "").trim().toLowerCase() ||
            (c.phone ?? "").trim().replace(/\s+/g, " ")
          if (!value) {
            return ""
          }
          return [
            (c.name ?? "").trim().toLowerCase(),
            value,
            (c.region ?? "").trim().toLowerCase(),
          ].join("|")
        })
      )
    ) {
      fields.push("booking")
    }

    return fields
  }, [formData])

  // the form is dirty but something in it will not pass, so the save button is
  // off and the note below it says which field
  const blockedFields = [...new Set([...invalidFields, ...duplicateFields])]
  const saveBlocked = hasFormChanged && blockedFields.length > 0

  const canFormBeSaved =
    !isFormPending &&
    isFormValid &&
    hasFormChanged &&
    !isLocked &&
    duplicateFields.length === 0

  return (
    <div className={profileStyles.memberSettings}>
      <form action={formAction} className={styles.formWrapper}>
        {isLocked && (
          <div
            className={classnames(
              flashStyles.flashMessage,
              flashStyles.warningFlashMessage
            )}
          >
            <span className={flashStyles.message}>
              an admin is currently updating your profile. editing is paused for
              a few minutes [please check back shortly].
            </span>
          </div>
        )}
        {!isLocked && loadProblems.length > 0 && (
          <div
            className={classnames(
              flashStyles.flashMessage,
              flashStyles.warningFlashMessage
            )}
          >
            <span className={flashStyles.message}>
              please check the following before you can save changes:{" "}
              {loadProblems.map(fieldLabel).join(", ")}
            </span>
          </div>
        )}
        <fieldset
          disabled={isLocked}
          className={classnames(
            styles.formFieldset,
            isLocked && styles.formFieldsetLocked
          )}
        >
          <div className={styles.formGroup}>
            <div className={styles.labelGroup}>
              <label htmlFor="display_name" className={styles.label}>
                {isAdminOnly ? "display name" : "display / artist name"}
                <span className={styles.asterisk}>*</span>
              </label>
              {isAdminOnly ? (
                <InfoBubble>
                  this is the name we use for your locked_by in the admin tables
                  and your profile url. you can change it in the account
                  settings.
                </InfoBubble>
              ) : (
                <InfoBubble>
                  this is your primary listing name. if you want to change it,
                  please go to your account settings. changing your display name
                  will also change the link to your public profile.
                </InfoBubble>
              )}
            </div>
            <div>
              <p className={styles.displayNameText}>{profile.display_name}</p>
              {!isAdminOnly && <ProfileUrlCopy slug={profile.slug} />}
            </div>
          </div>

          {!isAdminOnly && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label className={styles.label}>aliases</label>
                <InfoBubble>
                  you can add up to {maxCatalogLimits.aliases} aliases / other
                  artist names you use. the maximum length of a name is 50
                  characters.
                  <br />
                  <br />
                  grab and drag to sort by importance.
                </InfoBubble>
              </div>
              <AddableField
                values={formData.aliases || []}
                onChange={(aliases) => {
                  setFormData({ ...formData, aliases })
                  setErrors((prev) => deleteKey(prev, "aliases"))
                }}
                placeholder="add alias name"
                maxFields={maxCatalogLimits.aliases}
                hasError={!!errors?.aliases}
                onValidate={(value) => {
                  const result = aliasValidator.safeParse(value)
                  return result.success
                    ? null
                    : result.error.issues[0]?.message || "invalid value"
                }}
              />
              {errors?.aliases && <InputError error={errors.aliases} />}
            </div>
          )}
          {!isAdminOnly && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label className={styles.label}>in bands</label>
                <InfoBubble>
                  you can add up to {maxCatalogLimits.bands} bands or
                  performance groups you are part of. the maximum length of a
                  name is 50 characters.
                  <br />
                  <br />
                  grab and drag to sort by importance.
                </InfoBubble>
              </div>
              <AddableField
                values={formData.bands || []}
                onChange={(bands) => {
                  setFormData({ ...formData, bands })
                  setErrors((prev) => deleteKey(prev, "bands"))
                }}
                placeholder="add band name"
                maxFields={maxCatalogLimits.bands}
                hasError={!!errors?.bands}
                onValidate={(value) => {
                  const result = fieldValidators.bandName.safeParse(value)
                  return result.success
                    ? null
                    : result.error.issues[0]?.message || "invalid value"
                }}
              />
              {errors?.bands && <InputError error={errors.bands} />}
            </div>
          )}

          <LocationsField
            locations={formData.locations}
            setLocations={setLocations}
            removeLocation={removeLocation}
            locationsOpen={locationsOpen}
            setLocationsOpen={setLocationsOpen}
            locationRef={locationRef}
            maxCatalogLimits={maxCatalogLimits}
            errors={errors}
          />

          <WorkFieldsAndGenresField
            availableWorkFields={availableWorkFields}
            availableGenres={availableGenres}
            selectedWorkFields={selectedWorkFields}
            selectedGenres={selectedGenres}
            handleWorkFieldSelect={handleWorkFieldSelect}
            handleGenreSelect={handleGenreSelect}
            workFieldsOpen={workFieldsOpen}
            setWorkFieldsOpen={setWorkFieldsOpen}
            genresOpen={genresOpen}
            setGenresOpen={setGenresOpen}
            workFieldsRef={workFieldsRef}
            genresRef={genresRef}
            maxCatalogLimits={maxCatalogLimits}
            errors={errors}
          />

          <div className={styles.formGroup}>
            <div className={styles.labelGroup}>
              <label className={styles.label}>
                web links
                {!isAdminOnly && <span className={styles.asterisk}>*</span>}
              </label>
              <InfoBubble>
                you can add up to {maxCatalogLimits.links} links to your profile
                {!isAdminOnly && " and you must have at least one"}.
                <br />
                <br />
                please enter valid links starting with https:// or http://.
                <br />
                <br />
                grab and drag to sort by importance.
              </InfoBubble>
            </div>
            <WebLinkGroupField
              links={formData.links ?? []}
              setLinks={setLinks}
              maxFields={maxCatalogLimits.links}
              hasError={errors?.links?.some((e) => e !== invalidUrlError)}
              errors={errors.links}
            />
            {errors?.links && (
              <InputError
                /* ignore invalid url errors, they are shown next to each respective field in the web-link group field */
                error={errors.links.filter((e) => e !== invalidUrlError)}
              />
            )}
          </div>

          <div className={styles.formGroup}>
            <div className={styles.labelGroup}>
              <label className={styles.label}>affiliations</label>
              <InfoBubble>
                you can add up to {maxCatalogLimits.affiliations} affiliations
                to your name. this can be a crew or collective you are part of,
                a record label, an agency etc. the maximum length of a name is
                50 characters.
                <br />
                <br />
                you can add a link to the affiliation. please enter valid links
                starting with https:// or http://.
                <br />
                <br />
                grab and drag to sort by importance.
              </InfoBubble>
            </div>
            <AffiliationGroupField
              values={formData.affiliations || []}
              onChange={(affiliations) => {
                setFormData({ ...formData, affiliations })
                setErrors((prev) => deleteKey(prev, "affiliations"))
              }}
              placeholder="affiliation"
              maxFields={maxCatalogLimits.affiliations}
              hasError={!!errors?.affiliations}
            />
            {errors?.affiliations && <InputError error={errors.affiliations} />}
          </div>

          {!isAdminOnly && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label className={styles.label}>booking contact</label>
                <InfoBubble>
                  you can add up to {maxCatalogLimits.booking_contacts} booking
                  contacts for different regions or projects.
                  <br />
                  <br />
                  each contact can include the agent or agency name and must
                  have at least one of the following: link, email address, or
                  phone number.
                  <br />
                  <br />
                  links must start with http:// or https://.
                  <br />
                  phone numbers must start with + and country code, then only
                  digits, spaces and hyphens [-].
                </InfoBubble>
              </div>
              <BookingContactGroup
                value={formData.booking || []}
                onChange={setBookingContacts}
                maxFields={maxCatalogLimits.booking_contacts}
                hasError={!!errors?.booking}
                setFieldError={(error) =>
                  setErrors((prev) =>
                    error ? { ...prev, booking: [error] } : { ...prev }
                  )
                }
              />
              {errors?.booking && <InputError error={errors.booking} />}
            </div>
          )}

          <div className={styles.formGroup}>
            <div className={styles.labelGroup}>
              <label htmlFor="first_name" className={styles.label}>
                first name<span className={styles.asterisk}>*</span>
              </label>
              {isAdminOnly ? (
                <InfoBubble>
                  this info is only shown to other admins.
                </InfoBubble>
              ) : (
                <InfoBubble>
                  you can choose whether you want to disclose your first name to
                  other members [default setting], only to the admins [private],
                  or whether to show it on your public profile [public]. the
                  maximum length of a name is 50 characters.
                </InfoBubble>
              )}
            </div>
            <input
              type="text"
              id="first_name"
              name="first_name"
              autoComplete="off"
              placeholder="enter first name"
              value={formData.first_name || ""}
              onChange={handleChange}
              onBlur={handleBlur}
              className={classnames(
                styles.input,
                errors.first_name && styles.inputError
              )}
            />
            {errors?.first_name && <InputError error={errors.first_name} />}
            {!isAdminOnly && (
              <PrivacySelector
                value={formData.disclose.firstName}
                onChange={(value) => handleDiscloseChange("firstName", value)}
              />
            )}

            <br />
            {isAdminOnly && <br />}

            <div className={styles.labelGroup}>
              <label htmlFor="last_name" className={styles.label}>
                last name<span className={styles.asterisk}>*</span>
              </label>
              {isAdminOnly ? (
                <InfoBubble>
                  this info is only shown to other admins.
                </InfoBubble>
              ) : (
                <InfoBubble>
                  you can choose whether you want to disclose your last name to
                  other members, only to the admins [private, default setting],
                  or whether to show it on your public profile [public]. the
                  maximum length of a name is 50 characters.
                </InfoBubble>
              )}
            </div>
            <input
              type="text"
              id="last_name"
              name="last_name"
              autoComplete="off"
              placeholder="enter last name"
              value={formData.last_name || ""}
              onChange={handleChange}
              onBlur={handleBlur}
              className={classnames(
                styles.input,
                errors.last_name && styles.inputError
              )}
            />
            {errors?.last_name && <InputError error={errors.last_name} />}
            {!isAdminOnly && (
              <PrivacySelector
                value={formData.disclose.lastName}
                onChange={(value) => handleDiscloseChange("lastName", value)}
              />
            )}

            <br />
            {isAdminOnly && <br />}

            <div className={styles.labelGroup}>
              <label htmlFor="nickname" className={styles.label}>
                nickname
              </label>
              {isAdminOnly ? (
                <InfoBubble>
                  this info is only shown to other admins.
                </InfoBubble>
              ) : (
                <InfoBubble>
                  you can choose whether you want to disclose your nickname to
                  other members [default setting], only to the admins [private],
                  or whether to show it on your public profile [public]. the
                  maximum length of a name is 50 characters.
                </InfoBubble>
              )}
            </div>
            <input
              type="text"
              id="nickname"
              name="nickname"
              autoComplete="off"
              value={formData.nickname || ""}
              onChange={handleChange}
              onBlur={handleBlur}
              className={classnames(
                styles.input,
                errors.nickname && styles.inputError
              )}
              placeholder="nickname"
            />
            {errors?.nickname && <InputError error={errors.nickname} />}
            {!isAdminOnly && (
              <PrivacySelector
                value={formData.disclose.nickname}
                onChange={(value) => handleDiscloseChange("nickname", value)}
              />
            )}
          </div>

          <div className={styles.formGroup}>
            <div className={styles.labelGroup}>
              <label htmlFor="pronouns" className={styles.label}>
                pronouns
              </label>
              {isAdminOnly ? (
                <InfoBubble>
                  this info is only shown to other admins.
                </InfoBubble>
              ) : (
                <InfoBubble>
                  you can select the set of pronouns you want other people to
                  use when they talk or write about you. <br />
                  <br />
                  if your pronouns are not in the list, please write to
                  info@femalepressure.net and we can add them. <br />
                  <br />
                  you can choose whether you want to disclose your pronouns to
                  other members [default setting], only to the admins [private],
                  or whether to show them on your public profile [public].
                </InfoBubble>
              )}
            </div>
            <CustomSelect
              selected={formData.pronouns}
              onChange={(pronouns) => setFormData({ ...formData, pronouns })}
              options={availablePronouns.map((p) => ({ label: p, value: p }))}
              className={styles.input}
              placeholder="select your pronouns"
              optionListMaxHeight={500}
            />
            {errors?.pronouns && <InputError error={errors.pronouns} />}
            {!isAdminOnly && (
              <PrivacySelector
                value={formData.disclose.pronouns}
                onChange={(value) => handleDiscloseChange("pronouns", value)}
              />
            )}
          </div>

          {!isAdminOnly && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label htmlFor="email" className={styles.label}>
                  email<span className={styles.asterisk}>*</span>
                </label>
                <InfoBubble>
                  this is the email associated with your account. if you want to
                  change it, please go to your account settings. <br />
                  <br />
                  you can choose whether you want to disclose your email address
                  to other members [default setting], or only to the admins
                  [private], or whether to show it in the contact section of
                  your public profile [public].
                </InfoBubble>
              </div>
              <div>{formData.email}</div>
              <PrivacySelector
                value={formData.disclose.email}
                onChange={(value) => handleDiscloseChange("email", value)}
                disabled={
                  (formData.links || []).length === 0 ? "private" : undefined
                }
              />
              {errors?.discloseEmail && (
                <InputError error={errors.discloseEmail} />
              )}
            </div>
          )}

          <div className={styles.formGroup}>
            <div className={styles.labelGroup}>
              <label htmlFor="phone" className={styles.label}>
                phone number
              </label>
              {isAdminOnly ? (
                <InfoBubble>
                  this info is only shown to other admins.
                </InfoBubble>
              ) : (
                <InfoBubble>
                  please enter the phone number in international format,
                  starting with + followed by your country code [e.g. +43 1
                  10000]. after the + and country code, only numbers, spaces and
                  hyphens [-] are allowed. <br />
                  <br />
                  you can choose whether you want to disclose your phone number
                  to other members [default setting], only to the admins
                  [private], or whether to show it in the contact section of
                  your public profile [public].
                </InfoBubble>
              )}
            </div>
            <input
              type="tel"
              id="phone"
              name="phone"
              autoComplete="off"
              value={formData.phone || ""}
              onChange={handleChange}
              onBlur={handleBlur}
              className={classnames(
                styles.input,
                errors?.phone && styles.inputError
              )}
              placeholder="add your phone number"
            />
            {errors?.phone && <InputError error={errors.phone} />}
            {!isAdminOnly && (
              <PrivacySelector
                value={formData.disclose.phone}
                onChange={(value) => handleDiscloseChange("phone", value)}
              />
            )}
          </div>

          <div className={styles.labelGroup}>
            <label htmlFor="blurb" className={styles.label}>
              blurb
            </label>
            {isAdminOnly ? (
              <InfoBubble>this info is only shown to other admins.</InfoBubble>
            ) : (
              <InfoBubble>
                this is a place for a short message or personal note, whether to
                other members, to the admins, or just to yourself. you may also
                use it as a brief description on your public profile.
                <br />
                <br />
                the maximum length is 303 characters.
                <br />
                <br />
                you can choose who can see your blurb: all members [default],
                only admins [private], or everyone [public].
              </InfoBubble>
            )}
          </div>
          <textarea
            id="blurb"
            name="blurb"
            autoComplete="off"
            value={formData.blurb || ""}
            onChange={handleChange}
            maxLength={303}
            className={classnames(
              styles.textarea,
              errors.blurb && styles.inputError
            )}
            placeholder="write something you’d like to share…"
          />
          <CharacterCounter
            currentLength={formData.blurb?.length || 0}
            maxLength={303}
            className={styles.characterCounter}
            style={{ marginBottom: "-8px" }}
          />

          {errors?.blurb && <InputError error={errors.blurb} />}
          {!isAdminOnly && (
            <PrivacySelector
              value={formData.disclose.blurb}
              onChange={(value) => handleDiscloseChange("blurb", value)}
            />
          )}

          <FlashMessage
            isVisible={flashMessage !== null}
            variant={flashMessage?.variant}
            callback={() => setFormState(null)}
          >
            {flashMessage?.message}
          </FlashMessage>

          {saveBlocked && (
            <p className={styles.saveBlockedNote} aria-live="polite">
              please check {blockedFields.map(fieldLabel).join(", ")} before
              saving
            </p>
          )}

          <SubmitButton
            disabled={!canFormBeSaved}
            value={isFormPending ? "saving" : "save changes"}
            className={classnames(
              styles.submitButton,
              saveBlocked && styles.submitButtonWithNote,
              canFormBeSaved && styles.floatingButton
            )}
          />
        </fieldset>
      </form>
    </div>
  )
}

export default ProfileSettingsForm
