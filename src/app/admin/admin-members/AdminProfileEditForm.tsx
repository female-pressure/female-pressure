"use client"

import type { Member } from "@/interfaces/Member"
import type { WorkFields, Genres } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"
import type DiscloseLevel from "@/interfaces/DiscloseLevel"

import classnames from "classnames"
import { startTransition, useState, useEffect, useMemo, useRef } from "react"
import React from "react"

import { deleteKey } from "@/lib/object"
import { isMemberEditable } from "@/lib/memberStatus"
import {
  invalidUrlError,
  memberDeletedDuringEditError,
} from "@/lib/validation/errorMessages"
import { adminProfileSchemaFor } from "@/lib/validation/schemas"
import { useScrollToField } from "@/hooks/useScrollToField"
import { fieldsWithDuplicates } from "@/lib/validation/duplicates"
import {
  firstYearDeceased,
  isYearDeceasedValid,
  latestYearDeceased,
  profileSettingsValidators as fieldValidators,
  yearDeceasedError,
} from "@/lib/validation/validators"

import { useResettableActionState } from "@/hooks/action"
import { useProfileFormFields } from "@/hooks/useProfileFormFields"
import { updateMemberProfileAsAdmin } from "./adminProfileActions"
import AdminMemberIdStatus from "./AdminMemberIdStatus"

import AddableField from "@/components/form/AddableField"
import AffiliationGroupField from "@/components/form/AffiliationGroupField"
import BookingContactGroup from "@/components/form/BookingContactGroup"
import CharacterCounter from "@/components/form/CharacterCounter"
import CustomSelect from "@/components/form/CustomSelect"
import LocationsField from "@/components/form/LocationsField"
import WorkFieldsAndGenresField from "@/components/form/WorkfieldsAndGenresField"
import FieldLinkList from "@/components/form/FieldLinkList"
import FlashMessage from "@/components/shared/FlashMessage"
import InfoBubble from "@/components/shared/InfoBubble"
import InputError from "@/components/form/InputError"
import SubmitButton from "@/components/form/SubmitButton"
import WebLinkGroupField from "@/components/form/WebLinkGroupField"
import PrivacySelector from "@/app/member/profile-settings/PrivacySelector"
import {
  redirectAfterSessionEnded,
  redirectIfSessionEnded,
} from "@/lib/sessionEnded"

import styles from "@/components/form/Form.module.scss"
import profileStyles from "@/app/member/profile-settings/ProfileSettingsForm.module.scss"
import adminStyles from "./AdminMembers.module.scss"

type FormState = "success" | "validation-error" | "backend-error" | null

const DISCLOSURE_NOTE = "disclosure is always private for admin_only members."
const profileUpdateFailed = "error updating the profile"

interface AdminProfileEditFormProps {
  memberId: string
  profile: Member
  availableGenres: Genres
  availablePronouns: string[]
  availableWorkFields: WorkFields
  maxCatalogLimits: MaxCatalogLimits
  onSaved?: (profile: Member) => void
  // the edit lock ran out: nothing can be changed until "lock again" works
  lockLost?: boolean
}

const AdminProfileEditForm = ({
  memberId,
  profile,
  availableGenres,
  availablePronouns,
  availableWorkFields,
  maxCatalogLimits,
  onSaved,
  lockLost = false,
}: AdminProfileEditFormProps) => {
  const isAdminOnly = profile.memberStatus === "admin_only"

  // a last name that was never recorded may stay empty here; one that exists
  // must not be removable. taken from the loaded profile; the server re-decides
  // from the database on save.
  const lastNameMissing = profile.lastName === null
  const adminSchema = adminProfileSchemaFor(isAdminOnly, lastNameMissing)

  const {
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
  } = useProfileFormFields({
    profile,
    maxCatalogLimits,
    lastNameValidator: adminSchema.shape.lastName,
  })

  const [yearDeceased, setYearDeceased] = useState(
    profile.yearDeceased?.toString() ?? ""
  )
  const [formState, setFormState] = useState<FormState>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const { scrollToField, scrollToFirstField } = useScrollToField(formRef)
  // counts action results, so a second identical outcome still rebuilds the
  // flash: its reference code is new even when formState is not
  const [resultCount, setResultCount] = useState(0)
  const [flashMessage, setFlashMessage] = useState<{
    message: string
    variant: "error" | "success"
  } | null>(null)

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

  // which kind of value the database refused, per field, where it named one.
  // only the rolled-back branch of the action carries it
  const refused = "refused" in state ? state.refused : undefined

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
              ? profileUpdateFailed
              : typeof state.error === "string"
                ? state.error
                : state.error.join(", "),
          variant: "error",
        })
        break
      default:
        setFlashMessage(null)
    }
  }, [formState, resultCount])

  useEffect(() => {
    // the session has ended: the login page says so
    if (
      typeof state.error === "string" &&
      redirectIfSessionEnded(state.error)
    ) {
      return
    }
    // error first: a database failure can come with an outlined field, and the
    // flash has to carry its message rather than "there were some errors"
    setFormState(
      state.error
        ? "backend-error"
        : state.errors
          ? "validation-error"
          : state.success
            ? "success"
            : null
    )
    setResultCount((count) => count + 1)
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

  // every result, not every change in errors: a field outlined by a failed
  // save and cleared on blur has to be outlined again when the next save fails
  // the same way, with byte-identical errors
  useEffect(() => {
    if (state.errors) {
      setErrors(state.errors)
      scrollToFirstField(Object.keys(state.errors))
    }
  }, [state])

  const handleDiscloseChange = async (name: string, value: DiscloseLevel) => {
    let result: Response
    try {
      result = await fetch("/api/admin/set-disclose-level", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memberId, name, value }),
      })
    } catch {
      // no connection
      setFlashMessage({ message: profileUpdateFailed, variant: "error" })
      return
    }
    if (result.status === 401) {
      redirectAfterSessionEnded()
      return
    }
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
        // set here rather than through setFormState("backend-error"), which
        // reads the server action's state and so cannot carry this reference.
        setFlashMessage({
          message: reply?.reference
            ? `${profileUpdateFailed} [code ${reply.reference}]`
            : profileUpdateFailed,
          variant: "error",
        })
      }
    }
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
      "firstName",
      "lastName",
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

  // yearDeceased lives in its own state (admin-only, kept out of formData and
  // the shared schema), so it carries its own validity and change checks that
  // feed the save button alongside the profile fields
  const hasValidYearDeceased = isYearDeceasedValid(yearDeceased)
  const yearDeceasedChanged =
    yearDeceased !==
    ((state.profile
      ? state.profile.yearDeceased
      : profile.yearDeceased
    )?.toString() ?? "")

  // mirrors the unique indexes on names, so the save button stays off rather
  // than the save failing on a constraint. see lib/validation/duplicates.
  const duplicateFields = useMemo(
    () => fieldsWithDuplicates(formData),
    [formData]
  )

  // the form is dirty but something in it will not pass, so the save button is
  // off and the note below it says which field. yearDeceased is not in
  // formData, so it is appended here rather than coming out of the schema.
  const blockedFields = [
    ...new Set([
      ...invalidFields,
      ...(hasValidYearDeceased ? [] : ["yearDeceased"]),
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

  const isDeceased = profile.memberStatus === "deceased_member"

  // the database only lets a year be set from member_status member (the trigger
  // then flips it to deceased_member) and cleared again from deceased_member.
  // offering the field on any other status just fails on write.
  const canSetYearDeceased = isDeceased || profile.memberStatus === "member"

  // applicants and approved members are managed in the join/approval flow, so
  // their profile opens read-only here (the comment field, on the account tab,
  // stays editable for everyone)
  const editable = isMemberEditable(profile.memberStatus)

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
  const isUnverifiedEmail = !formData.email && !!formData.emailTobe
  const emailAddress = isUnverifiedEmail ? formData.emailTobe : formData.email

  return (
    <div className={profileStyles.memberSettings}>
      <form ref={formRef} action={formAction} className={styles.formWrapper}>
        <AdminMemberIdStatus member={profile} />
        <fieldset
          disabled={!editable || lockLost}
          className={classnames(
            adminStyles.editFieldset,
            !editable && adminStyles.readOnlyFieldset,
            lockLost && adminStyles.lockLostFieldset,
            lockLost && adminStyles.lockLostProfileFieldset
          )}
        >
          {canSetYearDeceased && (
            <div className={styles.formGroup}>
              <div
                data-field="yearDeceased"
                className={classnames(
                  styles.labelGroup,
                  adminStyles.yearLabelGroup
                )}
              >
                <label htmlFor="yearDeceased" className={styles.label}>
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
                id="yearDeceased"
                name="yearDeceased"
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
                  setErrors((prev) => deleteKey(prev, "yearDeceased"))
                }}
                onBlur={(event) =>
                  setErrors((prev) =>
                    isYearDeceasedValid(event.target.value)
                      ? deleteKey(prev, "yearDeceased")
                      : { ...prev, yearDeceased: [yearDeceasedError()] }
                  )
                }
                className={classnames(
                  styles.input,
                  adminStyles.yearInput,
                  errors?.yearDeceased && styles.inputError
                )}
              />
              {errors?.yearDeceased && (
                <InputError error={errors.yearDeceased} />
              )}
            </div>
          )}
          {!isAdminOnly && show(hasAliases) && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup} data-field="aliases">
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
              <div className={styles.labelGroup} data-field="bands">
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
              locations={formData.locations ?? []}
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
              <div className={styles.labelGroup} data-field="links">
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
                // an empty list is a link write the database refused, see outlinedFields
                hasError={
                  errors?.links !== undefined &&
                  (errors.links.length === 0 ||
                    errors.links.some((e) => e !== invalidUrlError))
                }
                errors={errors.links}
                refusedColumn={refused?.links}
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
              <div className={styles.labelGroup} data-field="affiliations">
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
                refusedColumn={refused?.affiliations}
              />
              {errors?.affiliations && (
                <InputError error={errors.affiliations} />
              )}
            </div>
          )}

          {!isDeceased && !isAdminOnly && show(hasBooking) && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup} data-field="booking">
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
                groupErrors={errors?.booking}
                refusedColumn={refused?.booking}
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
            <div className={styles.labelGroup} data-field="firstName">
              <label htmlFor="firstName" className={styles.label}>
                first name<span className={styles.asterisk}>*</span>
              </label>
              {isAdminOnly && <InfoBubble>{DISCLOSURE_NOTE}</InfoBubble>}
            </div>
            <input
              type="text"
              id="firstName"
              name="firstName"
              autoComplete="off"
              placeholder="enter first name"
              value={formData.firstName || ""}
              onChange={handleChange}
              onBlur={handleBlur}
              className={classnames(
                styles.input,
                errors.firstName && styles.inputError
              )}
            />
            {errors?.firstName && <InputError error={errors.firstName} />}
            <PrivacySelector
              value={formData.disclose.firstName}
              onChange={(value) => handleDiscloseChange("firstName", value)}
              readOnly={isAdminOnly}
            />

            <br />

            <div className={styles.labelGroup} data-field="lastName">
              <label htmlFor="lastName" className={styles.label}>
                last name
                {!lastNameMissing && <span className={styles.asterisk}>*</span>}
              </label>
              {isAdminOnly && <InfoBubble>{DISCLOSURE_NOTE}</InfoBubble>}
            </div>
            <input
              type="text"
              id="lastName"
              name="lastName"
              autoComplete="off"
              placeholder="enter last name"
              value={formData.lastName || ""}
              onChange={handleChange}
              onBlur={handleBlur}
              className={classnames(
                styles.input,
                errors.lastName && styles.inputError
              )}
            />
            {errors?.lastName && <InputError error={errors.lastName} />}
            <PrivacySelector
              value={formData.disclose.lastName}
              onChange={(value) => handleDiscloseChange("lastName", value)}
              readOnly={isAdminOnly}
            />

            {show(hasNickname) && (
              <>
                <br />

                <div className={styles.labelGroup} data-field="nickname">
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
              <div className={styles.labelGroup} data-field="pronouns">
                <label htmlFor="pronouns" className={styles.label}>
                  pronouns
                </label>
                {isAdminOnly && <InfoBubble>{DISCLOSURE_NOTE}</InfoBubble>}
              </div>
              <CustomSelect
                selected={formData.pronouns}
                onChange={(pronouns) => setFormData({ ...formData, pronouns })}
                disabled={lockLost}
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
              <div className={styles.labelGroup} data-field="phone">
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
              <div className={styles.labelGroup} data-field="blurb">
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
          // remounted per result, so the timer restarts with the new message
          key={resultCount}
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
                please check{" "}
                <FieldLinkList
                  fields={blockedFields}
                  onSelect={scrollToField}
                  className="errorLink"
                />{" "}
                before saving
              </p>
            )}

            <SubmitButton
              disabled={!canFormBeSaved || lockLost}
              value={isFormPending ? "saving" : "save changes"}
              className={classnames(
                styles.submitButton,
                saveBlocked && styles.submitButtonWithNote,
                canFormBeSaved && !lockLost && styles.floatingButton,
                lockLost && adminStyles.lockLost
              )}
            />
          </>
        )}
      </form>
    </div>
  )
}

export default AdminProfileEditForm
