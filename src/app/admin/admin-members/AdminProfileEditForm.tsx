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
  nonEmptyNameError,
} from "@/lib/validation/errorMessages"
import { memberProfileSettingsSchema } from "@/lib/validation/schemas"
import { profileSettingsValidators as fieldValidators } from "@/lib/validation/validators"

import { useResettableActionState } from "@/hooks/action"
import { useClickOutside } from "@/hooks/useClickOutside"
import { updateMemberProfileAsAdmin } from "./adminProfileActions"

import AddableField from "@/components/form/AddableField"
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

type FormState = "success" | "validation-error" | "backend-error" | null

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
    maxCatalogLimits,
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
          message: "there were some errors with your form",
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
    setFormData({ ...formData, ...state.profile })
  }, [JSON.stringify(state.profile)])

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: nullEmptyString(value) })

    if (errors && errors[name]) {
      setErrors(deleteKey(errors, name))
    }
  }

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target

    // Validate based on field name using schema field validators
    if (name === "first_name") {
      const result =
        memberProfileSettingsSchema.shape.first_name.safeParse(value)
      if (!result.success) {
        setErrors({
          ...errors,
          [name]: [result.error.issues[0]?.message || "invalid value"],
        })
      } else if (errors) {
        // clear error if validation passes
        setErrors(deleteKey(errors, name))
      }
    } else if (name === "last_name") {
      const result =
        memberProfileSettingsSchema.shape.last_name.safeParse(value)
      if (!result.success) {
        setErrors({
          ...errors,
          [name]: [result.error.issues[0]?.message || "invalid value"],
        })
      } else if (errors) {
        // clear error if validation passes
        setErrors(deleteKey(errors, name))
      }
    } else if (name === "nickname") {
      const result = memberProfileSettingsSchema.shape.nickname.safeParse(value)
      if (!result.success) {
        setErrors({
          ...errors,
          [name]: [result.error.issues[0]?.message || "invalid value"],
        })
      } else if (errors) {
        // clear error if validation passes
        setErrors(deleteKey(errors, name))
      }
    } else if (name === "phone") {
      const normalized = normalizePhone(value)

      setFormData((prev) => ({
        ...prev,
        phone: nullEmptyString(normalized),
      }))

      const result =
        memberProfileSettingsSchema.shape.phone.safeParse(normalized)
      if (!result.success) {
        setErrors({
          ...errors,
          [name]: [result.error.issues[0]?.message || "invalid value"],
        })
      } else if (errors) {
        // clear error if validation passes
        setErrors(deleteKey(errors, name))
      }
    }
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
      setFormState("backend-error")
    }
  }

  const setLocations = (locations: Array<{ geo_id: string; name: string }>) => {
    setFormData({ ...formData, locations })
    if (errors) {
      setErrors(deleteKey(errors, "locations"))
    }
  }

  const setLinks = (
    links: Array<{ url: string; service: string | null }> | null
  ) => {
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

  const normalizePhone = (value: string) => value.trim().replace(/\s+/g, " ")

  const isFormValid = useMemo(() => {
    const result = memberProfileSettingsSchema.safeParse(formData)
    return (
      result.success &&
      (formData.aliases || []).every((a) => aliasValidator.safeParse(a).success)
    )
  }, [formData])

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

    for (const field of fieldsToCompare) {
      const currentValue = formData[field]
      const initialValue = state.profile ? state.profile[field] : profile[field]

      if (JSON.stringify(currentValue) !== JSON.stringify(initialValue)) {
        return true
      }
    }

    return false
  }, [JSON.stringify(formData), JSON.stringify(state.profile), profile])

  // year_deceased lives in its own state (admin-only, kept out of formData and
  // the shared schema), so it carries its own validity and change checks that
  // feed the save button alongside the profile fields
  const isYearDeceasedValid =
    yearDeceased === "" || /^\d{4}$/.test(yearDeceased)
  const yearDeceasedChanged =
    yearDeceased !==
    ((state.profile
      ? state.profile.year_deceased
      : profile.year_deceased
    )?.toString() ?? "")

  // applicants and approved members are managed in the join/approval flow, so
  // their profile opens read-only here (the comment field, on the account tab,
  // stays editable for everyone)
  const editable = isMemberEditable(profile.member_status)

  // in read-only mode (applicants, approved) hide groups that carry no value —
  // those fields only ever apply to editable members, so an empty greyed field
  // is just noise. editable members (incl. admin_only) keep every field so they
  // can still be filled in
  const show = (hasValue: boolean) => editable || hasValue

  const hasYearDeceased = yearDeceased !== ""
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

  return (
    <div className={profileStyles.memberSettings}>
      <form action={formAction} className={styles.formWrapper}>
        <div className={classnames(styles.formGroup, adminStyles.idStatusRow)}>
          <div className={adminStyles.idField}>
            <label className={styles.label}>member id</label>
            <div className={adminStyles.memberIdValue}>{memberId}</div>
          </div>
          <div className={adminStyles.statusField}>
            <label className={styles.label}>member status</label>
            <div className={adminStyles.memberStatusValue}>
              {profile.member_status.replace(/_/g, " ")}
            </div>
          </div>
        </div>
        <fieldset
          disabled={!editable}
          className={classnames(
            adminStyles.editFieldset,
            !editable && adminStyles.readOnlyFieldset
          )}
        >
          {show(hasYearDeceased) && (
            <div className={styles.formGroup}>
              <label htmlFor="year_deceased" className={styles.label}>
                deceased
              </label>
              <input
                id="year_deceased"
                name="year_deceased"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={4}
                placeholder="YYYY"
                value={yearDeceased}
                onChange={(event) =>
                  setYearDeceased(
                    event.target.value.replace(/\D/g, "").slice(0, 4)
                  )
                }
                className={classnames(styles.input, adminStyles.yearInput)}
              />
              {errors?.year_deceased && (
                <InputError error={errors.year_deceased} />
              )}
            </div>
          )}
          {show(hasAliases) && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label className={styles.label}>aliases</label>
                <InfoBubble>
                  you can add up to {maxCatalogLimits.aliases} aliases / other
                  artist names you use. the maximum length of a name is 50
                  characters.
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
          {show(hasBands) && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label className={styles.label}>in bands</label>
                <InfoBubble>
                  you can add up to {maxCatalogLimits.bands} bands or
                  performance groups you are part of. the maximum length of a
                  name is 50 characters.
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
            />
          )}

          {show(hasLinks) && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label className={styles.label}>
                  web links<span className={styles.asterisk}>*</span>
                </label>
                <InfoBubble>
                  you can add up to {maxCatalogLimits.links} links to your
                  profile and you must have at least one.
                  <br />
                  <br />
                  please enter valid links starting with https:// or http://.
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
                  you can add up to {maxCatalogLimits.affiliations} affiliations
                  to your name. this can be a crew or collective you are part
                  of, a record label, an agency etc. the maximum length of a
                  name is 50 characters.
                </InfoBubble>
              </div>
              <AddableField
                values={formData.affiliations || []}
                onChange={(affiliations) => {
                  setFormData({ ...formData, affiliations })
                  setErrors((prev) => deleteKey(prev, "affiliations"))
                }}
                placeholder="affiliation"
                maxFields={maxCatalogLimits.affiliations}
                hasError={!!errors?.affiliations}
                onValidate={(value) => {
                  const result = fieldValidators.affiliation.safeParse(value)
                  return result.success
                    ? null
                    : result.error.issues[0]?.message || "invalid value"
                }}
              />
              {errors?.affiliations && (
                <InputError error={errors.affiliations} />
              )}
            </div>
          )}

          {show(hasBooking) && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label className={styles.label}>booking contact</label>
                <InfoBubble>
                  you can add up to {maxCatalogLimits.booking_contacts} booking
                  contacts for different regions or projects.
                  <br />
                  <br />
                  each contact must include the agent or agency name and one of
                  the following: link, email address, or phone number.
                  <br />
                  <br />
                  links must start with http:// or https://.
                  <br />
                  phone numbers must start with + and country code [only + sign,
                  digits, and spaces].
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
              <InfoBubble>
                you can choose whether you want to disclose your first name to
                other members [default setting], only to the admins [private],
                or whether to show it on your public profile [public]. the
                maximum length of a name is 50 characters.
              </InfoBubble>
            </div>
            <input
              type="text"
              id="first_name"
              name="first_name"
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
            />

            <br />

            <div className={styles.labelGroup}>
              <label htmlFor="last_name" className={styles.label}>
                last name<span className={styles.asterisk}>*</span>
              </label>
              <InfoBubble>
                you can choose whether you want to disclose your last name to
                other members, only to the admins [private, default setting], or
                whether to show it on your public profile [public]. the maximum
                length of a name is 50 characters.
              </InfoBubble>
            </div>
            <input
              type="text"
              id="last_name"
              name="last_name"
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
            />

            {show(hasNickname) && (
              <>
                <br />

                <div className={styles.labelGroup}>
                  <label htmlFor="nickname" className={styles.label}>
                    nickname
                  </label>
                  <InfoBubble>
                    you can choose whether you want to disclose your nickname to
                    other members [default setting], only to the admins
                    [private], or whether to show it on your public profile
                    [public]. the maximum length of a name is 50 characters.
                  </InfoBubble>
                </div>
                <input
                  type="text"
                  id="nickname"
                  name="nickname"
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
                <InfoBubble>
                  you can select the set of pronouns you want other people to
                  use when they talk or write about you. <br />
                  <br />
                  you can choose whether you want to disclose your pronouns to
                  other members [default setting], only to the admins [private],
                  or whether to show them on your public profile [public].
                </InfoBubble>
              </div>
              <CustomSelect
                selected={formData.pronouns}
                onChange={(pronouns) => setFormData({ ...formData, pronouns })}
                options={availablePronouns.map((p) => ({ label: p, value: p }))}
                className={styles.input}
                placeholder="select your pronouns"
              />
              {errors?.pronouns && <InputError error={errors.pronouns} />}
              <PrivacySelector
                value={formData.disclose.pronouns}
                onChange={(value) => handleDiscloseChange("pronouns", value)}
              />
            </div>
          )}

          <div className={styles.formGroup}>
            <div className={styles.labelGroup}>
              <label htmlFor="email" className={styles.label}>
                email<span className={styles.asterisk}>*</span>
              </label>
              <InfoBubble>
                the email address can only be changed by the member, because it
                has to be verified. you can still set who the address is
                disclosed to.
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

          {show(hasPhone) && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup}>
                <label htmlFor="phone" className={styles.label}>
                  phone number
                </label>
                <InfoBubble>
                  please enter the phone number in international format,
                  starting with + followed by your country code [e.g. +43 1
                  10000]. only the plus sign, numbers, and spaces are allowed.{" "}
                  <br />
                  <br />
                  you can choose whether you want to disclose your phone number
                  to other members [default setting], only to the admins
                  [private], or whether to show it in the contact section of
                  your public profile [public].
                </InfoBubble>
              </div>
              <input
                type="tel"
                id="phone"
                name="phone"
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
              <PrivacySelector
                value={formData.disclose.phone}
                onChange={(value) => handleDiscloseChange("phone", value)}
              />
            </div>
          )}

          {show(hasBlurb) && (
            <>
              <div className={styles.labelGroup}>
                <label htmlFor="blurb" className={styles.label}>
                  blurb
                </label>
                <InfoBubble>
                  this is a place for a short message or personal note, whether
                  to other members, to the admins, or just to yourself. you may
                  also use it as a brief description on your public profile.
                  <br />
                  <br />
                  the maximum length is 303 characters.
                  <br />
                  <br />
                  you can choose who can see your blurb: all members [default],
                  only admins [private], or everyone [public].
                </InfoBubble>
              </div>
              <textarea
                id="blurb"
                name="blurb"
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
              <PrivacySelector
                value={formData.disclose.blurb}
                onChange={(value) => handleDiscloseChange("blurb", value)}
              />
            </>
          )}
        </fieldset>

        <FlashMessage
          isVisible={flashMessage !== null}
          variant={flashMessage?.variant}
          callback={() => setFormState(null)}
        >
          {flashMessage?.message}
        </FlashMessage>

        {editable && (
          <SubmitButton
            disabled={
              isFormPending ||
              !isFormValid ||
              !isYearDeceasedValid ||
              (!hasFormChanged && !yearDeceasedChanged)
            }
            value={isFormPending ? "saving" : "save changes"}
            className={styles.submitButton}
          />
        )}
      </form>
    </div>
  )
}

export default AdminProfileEditForm
