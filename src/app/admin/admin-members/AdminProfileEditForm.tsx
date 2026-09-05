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
import { isMemberEditable } from "@/lib/memberStatus"
import {
  aliasMatchesDisplayNameError,
  invalidUrlError,
  memberDeletedDuringEditError,
  nonEmptyNameError,
} from "@/lib/validation/errorMessages"
import {
  adminProfileSchemaFor,
  memberProfileSettingsSchema,
} from "@/lib/validation/schemas"
import { fieldLabel } from "@/lib/validation/fieldLabels"
import {
  firstYearDeceased,
  isYearDeceasedValid,
  latestYearDeceased,
  normalizePhone,
  profileSettingsValidators as fieldValidators,
  urlKey,
  yearDeceasedError,
} from "@/lib/validation/validators"

import { useResettableActionState } from "@/hooks/action"
import { useClickOutside } from "@/hooks/useClickOutside"
import { updateMemberProfileAsAdmin } from "./adminProfileActions"
import AdminMemberIdStatus from "./AdminMemberIdStatus"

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
import SubmitButton from "@/components/form/SubmitButton"
import WebLinkGroupField from "@/components/form/WebLinkGroupField"
import PrivacySelector from "@/app/member/profile-settings/PrivacySelector"

import styles from "@/components/form/Form.module.scss"
import profileStyles from "@/app/member/profile-settings/ProfileSettingsForm.module.scss"
import adminStyles from "./AdminMembers.module.scss"
import type { WebLink } from "@/interfaces/models/webLink"

type FormState = "success" | "validation-error" | "backend-error" | null

const DISCLOSURE_NOTE = "disclosure is always private for admin_only members."

interface AdminProfileEditFormProps {
  memberId: string
  profile: Member
  availableGenres: Genres
  availablePronouns: string[]
  availableWorkFields: WorkFields
  maxCatalogLimits: MaxCatalogLimits
  onSaved?: (profile: Member) => void
}

const AdminProfileEditForm = ({
  memberId,
  profile,
  availableGenres,
  availablePronouns,
  availableWorkFields,
  maxCatalogLimits,
  onSaved,
}: AdminProfileEditFormProps) => {
  const [formData, setFormData] = useState<Member>(profile)
  const [errors, setErrors] = useState<FormError>({})
  const [yearDeceased, setYearDeceased] = useState(
    profile.year_deceased?.toString() ?? ""
  )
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

  const updateWithAdditionalData = updateMemberProfileAsAdmin.bind(
    null,
    memberId,
    formData,
    yearDeceased
  )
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
          message: "there were some errors with the form",
          variant: "error",
        })
        break
      case "backend-error":
        setFlashMessage({
          message:
            state.error === undefined
              ? "error updating the profile"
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

  // push the freshly-saved record up so the panel's copy (shared with the
  // account tab and used to re-seed this form when tabs switch) stays current
  useEffect(() => {
    if (state.success && state.profile) {
      onSaved?.(state.profile)
    }
  }, [state.success, JSON.stringify(state.profile)])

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

  const isAdminOnly = profile.member_status === "admin_only"

  // a last name that was never recorded may stay empty here; one that exists
  // must not be removable. taken from the loaded profile; the server re-decides
  // from the database on save.
  const lastNameMissing = profile.last_name === null
  const adminSchema = adminProfileSchemaFor(isAdminOnly, lastNameMissing)

  const singleFieldValidators = {
    first_name: memberProfileSettingsSchema.shape.first_name,
    last_name: adminSchema.shape.last_name,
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

  // a value that was already invalid when the panel opened gets its message
  // straight away, so the field itself carries the outline and the explanation
  // instead of only the note above the save button.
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

    // while the admin is typing, an error is cleared but not raised: a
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
    const result = await fetch("/api/admin/set-disclose-level", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ memberId, name, value }),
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
      const reply = await result.json().catch(() => null)
      if (reply?.deleted) {
        setFlashMessage({
          message: memberDeletedDuringEditError,
          variant: "error",
        })
      } else {
        setFormState("backend-error")
      }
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
    const result = adminSchema.safeParse(formData)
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

  // year_deceased lives in its own state (admin-only, kept out of formData and
  // the shared schema), so it carries its own validity and change checks that
  // feed the save button alongside the profile fields
  const hasValidYearDeceased = isYearDeceasedValid(yearDeceased)
  const yearDeceasedChanged =
    yearDeceased !==
    ((state.profile
      ? state.profile.year_deceased
      : profile.year_deceased
    )?.toString() ?? "")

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
  // off and the note below it says which field. year_deceased is not in
  // formData, so it is appended here rather than coming out of the schema.
  const blockedFields = [
    ...new Set([
      ...invalidFields,
      ...(hasValidYearDeceased ? [] : ["year_deceased"]),
      ...duplicateFields,
    ]),
  ]
  const saveBlocked =
    (hasFormChanged || yearDeceasedChanged) && blockedFields.length > 0

  const canFormBeSaved =
    !isFormPending &&
    isFormValid &&
    hasValidYearDeceased &&
    duplicateFields.length === 0 &&
    (hasFormChanged || yearDeceasedChanged)

  const isDeceased = profile.member_status === "deceased_member"

  // the database only lets a year be set from member_status member (the trigger
  // then flips it to deceased_member) and cleared again from deceased_member.
  // offering the field on any other status just fails on write.
  const canSetYearDeceased = isDeceased || profile.member_status === "member"

  // applicants and approved members are managed in the join/approval flow, so
  // their profile opens read-only here (the comment field, on the account tab,
  // stays editable for everyone)
  const editable = isMemberEditable(profile.member_status)

  // in read-only mode (applicants, approved) hide groups that carry no value —
  // those fields only ever apply to editable members, so an empty greyed field
  // is just noise. editable members (incl. admin_only) keep every field so they
  // can still be filled in
  const show = (hasValue: boolean) => editable || hasValue

  const hasAliases = (formData.aliases?.length ?? 0) > 0
  const hasBands = (formData.bands?.length ?? 0) > 0
  const hasLocations = (formData.locations?.length ?? 0) > 0
  const hasWorkFields = selectedWorkFields.length > 0
  const hasGenres = selectedGenres.length > 0
  const hasWorkOrGenres = hasWorkFields || hasGenres
  const hasLinks = (formData.links?.length ?? 0) > 0
  const hasAffiliations = (formData.affiliations?.length ?? 0) > 0
  const hasBooking = (formData.booking?.length ?? 0) > 0
  const hasNickname = !!formData.nickname?.trim()
  const hasPronouns = !!formData.pronouns
  const hasPhone = !!formData.phone?.trim()
  const hasBlurb = !!formData.blurb?.trim()
  const isUnverifiedEmail = !formData.email && !!formData.email_tobe
  const emailAddress = isUnverifiedEmail ? formData.email_tobe : formData.email

  return (
    <div className={profileStyles.memberSettings}>
      <form action={formAction} className={styles.formWrapper}>
        <AdminMemberIdStatus member={profile} />
        <fieldset
          disabled={!editable}
          className={classnames(
            adminStyles.editFieldset,
            !editable && adminStyles.readOnlyFieldset
          )}
        >
          {canSetYearDeceased && (
            <div className={styles.formGroup}>
              <div
                className={classnames(
                  styles.labelGroup,
                  adminStyles.yearLabelGroup
                )}
              >
                <label htmlFor="year_deceased" className={styles.label}>
                  deceased
                </label>
                <InfoBubble>
                  setting a year marks this member as deceased [the status
                  changes to deceased_member and any admin status is removed].
                  clearing it sets the status back to member. the year has to be
                  between {firstYearDeceased} and {latestYearDeceased()}.
                </InfoBubble>
              </div>
              <input
                id="year_deceased"
                name="year_deceased"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={4}
                placeholder="yyyy"
                value={yearDeceased}
                onChange={(event) => {
                  setYearDeceased(
                    event.target.value.replace(/\D/g, "").slice(0, 4)
                  )
                  setErrors((prev) => deleteKey(prev, "year_deceased"))
                }}
                onBlur={(event) =>
                  setErrors((prev) =>
                    isYearDeceasedValid(event.target.value)
                      ? deleteKey(prev, "year_deceased")
                      : { ...prev, year_deceased: [yearDeceasedError()] }
                  )
                }
                className={classnames(
                  styles.input,
                  adminStyles.yearInput,
                  errors?.year_deceased && styles.inputError
                )}
              />
              {errors?.year_deceased && (
                <InputError error={errors.year_deceased} />
              )}
            </div>
          )}
          {!isAdminOnly && show(hasAliases) && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label className={styles.label}>aliases</label>
                <InfoBubble>
                  you can add up to {maxCatalogLimits.aliases} aliases. the
                  maximum length of a name is 50 characters.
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
          {!isAdminOnly && show(hasBands) && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label className={styles.label}>in bands</label>
                <InfoBubble>
                  you can add up to {maxCatalogLimits.bands} bands names. the
                  maximum length of a name is 50 characters.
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

          {show(hasLocations) && (
            <LocationsField
              locations={formData.locations}
              setLocations={setLocations}
              removeLocation={removeLocation}
              locationsOpen={locationsOpen}
              setLocationsOpen={setLocationsOpen}
              locationRef={locationRef}
              maxCatalogLimits={maxCatalogLimits}
              errors={errors}
              infoBubble={
                <InfoBubble>
                  you can add up to {maxCatalogLimits.locations} locations and
                  there must be at least one. the first location is the primary
                  one.
                  <br />
                  <br />
                  grab and drag the tags to reorder the locations.
                </InfoBubble>
              }
            />
          )}

          {show(hasWorkOrGenres) && (
            <WorkFieldsAndGenresField
              availableWorkFields={availableWorkFields}
              availableGenres={availableGenres}
              selectedWorkFields={selectedWorkFields}
              selectedGenres={selectedGenres}
              showWorkFields={show(hasWorkFields)}
              showGenres={show(hasGenres)}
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
              workFieldsInfo={
                <InfoBubble>
                  you can add up to {maxCatalogLimits.work_fields} work fields
                  and there must be at least one.
                  <br />
                  <br />
                  grab and drag the tags to sort the work fields by importance.
                </InfoBubble>
              }
              genresInfo={
                <InfoBubble>
                  you can add up to {maxCatalogLimits.genres} music genres.
                  <br />
                  <br />
                  grab and drag the tags to sort the music genres by importance.
                </InfoBubble>
              }
            />
          )}

          {show(hasLinks) && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label className={styles.label}>
                  {editable ? "web links" : "web link"}
                  {!isAdminOnly && <span className={styles.asterisk}>*</span>}
                </label>
                <InfoBubble>
                  you can add up to {maxCatalogLimits.links} links
                  {!isAdminOnly && " and there must be at least one"}. please
                  enter valid links starting with https:// or http://.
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
                readOnly={!editable}
              />
              {errors?.links && (
                <InputError
                  /* ignore invalid url errors, they are shown next to each respective field in the web-link group field */
                  error={errors.links.filter((e) => e !== invalidUrlError)}
                />
              )}
            </div>
          )}

          {show(hasAffiliations) && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label className={styles.label}>affiliations</label>
                <InfoBubble>
                  you can add up to {maxCatalogLimits.affiliations}{" "}
                  affiliations. this can be a crew or collective, a record
                  label, an agency etc. the maximum length of a name is 50
                  characters.
                  <br />
                  <br />
                  you can add a link to the affiliation. please enter valid
                  links starting with https:// or http://.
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
              {errors?.affiliations && (
                <InputError error={errors.affiliations} />
              )}
            </div>
          )}

          {!isDeceased && !isAdminOnly && show(hasBooking) && (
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
              {isAdminOnly && <InfoBubble>{DISCLOSURE_NOTE}</InfoBubble>}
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
            <PrivacySelector
              value={formData.disclose.firstName}
              onChange={(value) => handleDiscloseChange("firstName", value)}
              readOnly={isAdminOnly}
            />

            <br />

            <div className={styles.labelGroup}>
              <label htmlFor="last_name" className={styles.label}>
                last name
                {!lastNameMissing && <span className={styles.asterisk}>*</span>}
              </label>
              {isAdminOnly && <InfoBubble>{DISCLOSURE_NOTE}</InfoBubble>}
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
            <PrivacySelector
              value={formData.disclose.lastName}
              onChange={(value) => handleDiscloseChange("lastName", value)}
              readOnly={isAdminOnly}
            />

            {show(hasNickname) && (
              <>
                <br />

                <div className={styles.labelGroup}>
                  <label htmlFor="nickname" className={styles.label}>
                    nickname
                  </label>
                  {isAdminOnly && <InfoBubble>{DISCLOSURE_NOTE}</InfoBubble>}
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
                <PrivacySelector
                  value={formData.disclose.nickname}
                  onChange={(value) => handleDiscloseChange("nickname", value)}
                  readOnly={isAdminOnly}
                />
              </>
            )}
          </div>

          {show(hasPronouns) && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label htmlFor="pronouns" className={styles.label}>
                  pronouns
                </label>
                {isAdminOnly && <InfoBubble>{DISCLOSURE_NOTE}</InfoBubble>}
              </div>
              <CustomSelect
                selected={formData.pronouns}
                onChange={(pronouns) => setFormData({ ...formData, pronouns })}
                options={availablePronouns.map((p) => ({ label: p, value: p }))}
                className={styles.input}
                placeholder="select pronouns"
                optionListMaxHeight={500}
              />
              {errors?.pronouns && <InputError error={errors.pronouns} />}
              <PrivacySelector
                value={formData.disclose.pronouns}
                onChange={(value) => handleDiscloseChange("pronouns", value)}
                readOnly={isAdminOnly}
              />
            </div>
          )}

          {!isDeceased && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label htmlFor="email" className={styles.label}>
                  {isUnverifiedEmail ? (
                    "unverified email"
                  ) : (
                    <>
                      email<span className={styles.asterisk}>*</span>
                    </>
                  )}
                </label>
                <InfoBubble>
                  {isAdminOnly
                    ? DISCLOSURE_NOTE
                    : isUnverifiedEmail
                      ? "this email address is not verified."
                      : "admins can change the disclosure of a member's email but cannot change the address itself."}
                </InfoBubble>
              </div>
              <div
                className={
                  isUnverifiedEmail ? adminStyles.unverifiedEmail : undefined
                }
              >
                {emailAddress ? (
                  <a
                    href={`mailto:${emailAddress}`}
                    className={classnames("clickLink", adminStyles.contactLink)}
                  >
                    {emailAddress}
                  </a>
                ) : (
                  emailAddress
                )}
              </div>
              {!isUnverifiedEmail && (
                <>
                  <PrivacySelector
                    value={formData.disclose.email}
                    onChange={(value) => handleDiscloseChange("email", value)}
                    disabled={
                      (formData.links || []).length === 0
                        ? "private"
                        : undefined
                    }
                    readOnly={isAdminOnly}
                  />
                  {errors?.discloseEmail && (
                    <InputError error={errors.discloseEmail} />
                  )}
                </>
              )}
            </div>
          )}

          {!isDeceased && show(hasPhone) && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label htmlFor="phone" className={styles.label}>
                  phone number
                </label>
                <InfoBubble>
                  please enter the phone number in international format,
                  starting with + followed by the country code [e.g. +43 1
                  10000]. after the + and country code, only numbers, spaces and
                  hyphens [-] are allowed.{" "}
                  {isAdminOnly && (
                    <>
                      <br />
                      <br />
                      {DISCLOSURE_NOTE}
                    </>
                  )}
                </InfoBubble>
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
                placeholder="add phone number"
              />
              {errors?.phone && <InputError error={errors.phone} />}
              <PrivacySelector
                value={formData.disclose.phone}
                onChange={(value) => handleDiscloseChange("phone", value)}
                readOnly={isAdminOnly}
              />
            </div>
          )}

          {show(hasBlurb) && (
            <>
              <div className={styles.labelGroup}>
                <label htmlFor="blurb" className={styles.label}>
                  blurb
                </label>
                {isAdminOnly && <InfoBubble>{DISCLOSURE_NOTE}</InfoBubble>}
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
                placeholder="update something the member likes to share…"
              />
              <CharacterCounter
                currentLength={formData.blurb?.length || 0}
                maxLength={303}
                className={styles.characterCounter}
                style={{ marginBottom: "-8px" }}
              />

              {errors?.blurb && <InputError error={errors.blurb} />}
              <PrivacySelector
                value={formData.disclose.blurb}
                onChange={(value) => handleDiscloseChange("blurb", value)}
                readOnly={isAdminOnly}
              />
            </>
          )}
        </fieldset>

        <FlashMessage
          isVisible={flashMessage !== null}
          variant={flashMessage?.variant}
          callback={() => {
            setFormState(null)
            setFlashMessage(null)
          }}
        >
          {flashMessage?.message}
        </FlashMessage>

        {editable && (
          <>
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
          </>
        )}
      </form>
    </div>
  )
}

export default AdminProfileEditForm
