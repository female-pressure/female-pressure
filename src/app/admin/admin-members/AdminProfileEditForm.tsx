"use client"

import type { AdminMemberDetail } from "@/interfaces/AdminMemberDetail"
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
  lockNotHeldError,
  memberDeletedDuringEditError,
  sessionEndedError,
} from "@/lib/validation/errorMessages"
import {
  buildAdminProfileSchema,
  profileEntryNameSchema,
  yearDeceasedSchema,
  blurbMaxLength,
  nameMaxLength,
} from "@/lib/validation/schemas"
import { useScrollToField } from "@/hooks/useScrollToField"
import { fieldsWithDuplicates } from "@/lib/validation/duplicates"
import {
  firstYearDeceased,
  latestYearDeceased,
} from "@/lib/validation/validators"

import { useResettableActionState } from "@/hooks/action"
import { useProfileFormFields } from "@/hooks/useProfileFormFields"
import { updateMemberProfileAsAdmin } from "./adminProfileActions"
import AdminMemberIdStatus from "./AdminMemberIdStatus"
import CopyIcon from "@/components/shared/CopyIcon"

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
import InputError, { fieldAria } from "@/components/form/InputError"
import SubmitButton from "@/components/form/SubmitButton"
import WebLinkGroupField from "@/components/form/WebLinkGroupField"
import PrivacySelector from "@/app/member/profile-settings/PrivacySelector"
import { useLockCheckWhenDirty, useLockRefusal } from "@/hooks/useLockRefusal"

import styles from "@/components/form/Form.module.scss"
import profileStyles from "@/app/member/profile-settings/ProfileSettingsForm.module.scss"
import adminStyles from "./AdminMembers.module.scss"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"

const aria = fieldAria("admin-profile")

type FormState = "success" | "validation-error" | "backend-error" | null

const DISCLOSURE_NOTE = "disclosure is always private for admin_only members."
const profileUpdateFailed = "error updating the profile"

interface AdminProfileEditFormProps {
  memberId: string
  profile: AdminMemberDetail
  availableGenres: Genres
  availablePronouns: string[]
  availableWorkFields: WorkFields
  maxCatalogLimits: MaxCatalogLimits
  onSaved?: (profile: AdminMemberDetail) => void
  // the edit lock ran out: nothing can be changed until "lock again" works
  lockLost?: boolean
  mediaDomains: MediaDomain[]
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
  mediaDomains,
}: AdminProfileEditFormProps) => {
  const isAdminOnly = profile.memberStatus === "admin_only"

  // a never-recorded last name may stay empty, an existing one must not be
  // removable. from the loaded profile; the server re-decides on save
  const lastNameMissing = profile.lastName === null
  const adminSchema = buildAdminProfileSchema(isAdminOnly, lastNameMissing)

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
  const [nameCopied, setNameCopied] = useState(false)
  const [formState, setFormState] = useState<FormState>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const { scrollToField, scrollToFirstField } = useScrollToField(formRef)
  // counts action results, so a second identical outcome still rebuilds the
  // flash: its reference code is new even when formState is not
  const [resultCount, setResultCount] = useState(0)
  const refuseLock = useLockRefusal()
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
  const refusedRow = "refusedRow" in state ? state.refusedRow : undefined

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
          message: state.error ?? profileUpdateFailed,
          variant: "error",
        })
        break
      default:
        setFlashMessage(null)
    }
  }, [formState, resultCount])

  useEffect(() => {
    // a lock refusal goes to the page, which offers "lock again"
    if (
      "lockLost" in state &&
      state.lockLost &&
      typeof state.error === "string"
    ) {
      refuseLock(state.error)
      setFormState(null)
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

  // the panel's copy re-seeds this form on a tab switch, so it must stay current
  useEffect(() => {
    if (state.success && state.profile) {
      onSaved?.(state.profile)
    }
  }, [state.success, JSON.stringify(state.profile)])

  // keyed on the save, not on the errors: a field cleared on blur has to be
  // outlined again when the next save fails in exactly the same way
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
      setFlashMessage({ message: sessionEndedError, variant: "error" })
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
      if (result.status === 423) {
        refuseLock(reply?.error ?? lockNotHeldError)
        return
      }
      if (reply?.deleted) {
        setFlashMessage({
          message: memberDeletedDuringEditError,
          variant: "error",
        })
      } else {
        // not via setFormState("backend-error"): that reads the action's state,
        // which cannot carry this reference
        setFlashMessage({
          message: reply?.reference
            ? `${profileUpdateFailed} [code ${reply.reference}]`
            : profileUpdateFailed,
          variant: "error",
        })
      }
    }
  }

  // named in the note by the save button: an invalid value nobody focuses
  // (autofill, a legacy profile without last name) would leave it off unexplained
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

  const hasFormChanged = useMemo(() => {
    const fieldsToCompare: (keyof AdminMemberDetail)[] = [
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

    // the database returns null where the form holds [] or "", so they count
    // as equal — otherwise filling a field and clearing it leaves it dirty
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

  // yearDeceased is admin-only and outside formData and the shared schema, so
  // it brings its own validity and change checks for the save button
  const hasValidYearDeceased =
    yearDeceasedSchema.safeParse(yearDeceased).success
  const yearDeceasedChanged =
    yearDeceased !==
    ((state.profile
      ? state.profile.yearDeceased
      : profile.yearDeceased
    )?.toString() ?? "")

  // mirrors the unique indexes on names, so the save button stays off rather
  // than the save failing on a constraint
  const duplicateFields = useMemo(
    () => fieldsWithDuplicates(formData),
    [formData]
  )

  // dirty but not valid: the button is off and the note says which field.
  // yearDeceased is not in formData, so it is appended here
  const blockedFields = [
    ...new Set([
      ...invalidFields,
      ...(hasValidYearDeceased ? [] : ["yearDeceased"]),
      ...duplicateFields,
    ]),
  ]
  const saveBlocked =
    (hasFormChanged || yearDeceasedChanged) && blockedFields.length > 0

  useLockCheckWhenDirty(hasFormChanged || yearDeceasedChanged)

  const canFormBeSaved =
    !isFormPending &&
    isFormValid &&
    hasValidYearDeceased &&
    duplicateFields.length === 0 &&
    (hasFormChanged || yearDeceasedChanged)

  const isDeceased = profile.memberStatus === "deceased_member"

  // the database only lets a year be set from member_status member (a trigger
  // flips it to deceased_member) and cleared again from there
  const canSetYearDeceased = isDeceased || profile.memberStatus === "member"

  // applicants and approved members belong to the join flow, so their profile
  // is read-only here; the comment field on the account tab stays editable
  const editable = isMemberEditable(profile.memberStatus)

  // read-only profiles hide empty groups: a greyed empty field is noise.
  // editable members keep every field, so they can still be filled in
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

  const fieldsetDisabled = !editable || lockLost
  const fieldsetClass = classnames(
    adminStyles.editFieldset,
    !editable && adminStyles.readOnlyFieldset,
    lockLost && adminStyles.lockLostFieldset,
    lockLost && adminStyles.lockLostProfileFieldset
  )

  const fullName = [formData.firstName, formData.lastName]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(" ")

  const copyFullName = () => {
    navigator.clipboard.writeText(fullName)
    setNameCopied(true)
    setTimeout(() => setNameCopied(false), 200)
  }

  return (
    <div className={profileStyles.memberSettings}>
      <form ref={formRef} action={formAction} className={styles.formWrapper}>
        <AdminMemberIdStatus member={profile} />
        {/* outside the fieldset, so the name can be copied on a read-only
            profile too */}
        <div className={classnames(styles.formGroup, adminStyles.nameRow)}>
          <div className={adminStyles.fullNameField}>
            <div className={styles.labelGroup}>
              <label className={styles.label}>full name</label>
            </div>
            <div className={adminStyles.fullNameValue}>
              {fullName && (
                <CopyIcon
                  copied={nameCopied}
                  onClick={copyFullName}
                  alt="copy full name"
                  className={adminStyles.nameCopyIcon}
                />
              )}
              {fullName}
            </div>
          </div>
          {canSetYearDeceased && (
            <fieldset disabled={fieldsetDisabled} className={fieldsetClass}>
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
                {...aria.props("yearDeceased", errors?.yearDeceased)}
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
                onBlur={(event) => {
                  const result = yearDeceasedSchema.safeParse(
                    event.target.value
                  )
                  setErrors((prev) =>
                    result.success
                      ? deleteKey(prev, "yearDeceased")
                      : {
                          ...prev,
                          yearDeceased: [result.error.issues[0].message],
                        }
                  )
                }}
                className={classnames(
                  styles.input,
                  adminStyles.yearInput,
                  errors?.yearDeceased && styles.inputError
                )}
              />
              {errors?.yearDeceased && (
                <InputError
                  id={aria.id("yearDeceased")}
                  error={errors.yearDeceased}
                />
              )}
            </fieldset>
          )}
        </div>
        <fieldset disabled={fieldsetDisabled} className={fieldsetClass}>
          {!isAdminOnly && show(hasAliases) && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup} data-field="aliases">
                <label className={styles.label}>aliases</label>
                <InfoBubble>
                  you can add up to {maxCatalogLimits.aliases} aliases. the
                  maximum length of a name is {nameMaxLength} characters.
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
                refusedRow={refusedRow?.aliases}
                errorId={aria.id("aliases")}
                onValidate={(value) => {
                  const result = aliasValidator.safeParse(value)
                  return result.success
                    ? null
                    : result.error.issues[0]?.message || "invalid value"
                }}
              />
              {errors?.aliases && (
                <InputError id={aria.id("aliases")} error={errors.aliases} />
              )}
            </div>
          )}
          {!isAdminOnly && show(hasBands) && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup} data-field="bands">
                <label className={styles.label}>in bands</label>
                <InfoBubble>
                  you can add up to {maxCatalogLimits.bands} bands names. the
                  maximum length of a name is {nameMaxLength} characters.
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
                refusedRow={refusedRow?.bands}
                errorId={aria.id("bands")}
                onValidate={(value) => {
                  const result = profileEntryNameSchema.safeParse(value)
                  return result.success
                    ? null
                    : result.error.issues[0]?.message || "invalid value"
                }}
              />
              {errors?.bands && (
                <InputError id={aria.id("bands")} error={errors.bands} />
              )}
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
              refusedRow={refusedRow?.locations}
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
              refusedRow={refusedRow}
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
                mediaDomains={mediaDomains}
                links={formData.links ?? []}
                setLinks={setLinks}
                maxFields={maxCatalogLimits.links}
                // an empty list means the database refused a link write
                hasError={
                  errors?.links !== undefined &&
                  (errors.links.length === 0 ||
                    errors.links.some((e) => e !== invalidUrlError))
                }
                errors={errors.links}
                refusedColumn={refused?.links}
                refusedRow={refusedRow?.links}
                errorId={aria.id("links")}
                readOnly={!editable}
              />
              {errors?.links && (
                <InputError
                  id={aria.id("links")}
                  /* invalid urls are shown next to each link instead */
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
                  label, an agency etc. the maximum length of a name is{" "}
                  {nameMaxLength} characters.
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
                refusedRow={refusedRow?.affiliations}
                errorId={aria.id("affiliations")}
              />
              {errors?.affiliations && (
                <InputError
                  id={aria.id("affiliations")}
                  error={errors.affiliations}
                />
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
                refusedRow={refusedRow?.booking}
                errorId={aria.id("booking")}
                setFieldError={(error) =>
                  setErrors((prev) =>
                    error ? { ...prev, booking: [error] } : { ...prev }
                  )
                }
              />
              {errors?.booking && (
                <InputError id={aria.id("booking")} error={errors.booking} />
              )}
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
              {...aria.props("firstName", errors?.firstName)}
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
            {errors?.firstName && (
              <InputError id={aria.id("firstName")} error={errors.firstName} />
            )}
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
              {...aria.props("lastName", errors?.lastName)}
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
            {errors?.lastName && (
              <InputError id={aria.id("lastName")} error={errors.lastName} />
            )}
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
                  {...aria.props("nickname", errors?.nickname)}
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
                {errors?.nickname && (
                  <InputError
                    id={aria.id("nickname")}
                    error={errors.nickname}
                  />
                )}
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
                <label id={aria.labelId("pronouns")} className={styles.label}>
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
                labelId={aria.labelId("pronouns")}
                optionListMaxHeight={500}
              />
              {errors?.pronouns && (
                <InputError id={aria.id("pronouns")} error={errors.pronouns} />
              )}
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
                <label className={styles.label}>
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
                    <InputError
                      id={aria.id("discloseEmail")}
                      error={errors.discloseEmail}
                    />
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
                {...aria.props("phone", errors?.phone)}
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
              {errors?.phone && (
                <InputError id={aria.id("phone")} error={errors.phone} />
              )}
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
                {...aria.props("blurb", errors?.blurb)}
                id="blurb"
                name="blurb"
                autoComplete="off"
                value={formData.blurb || ""}
                onChange={handleChange}
                maxLength={blurbMaxLength}
                className={classnames(
                  styles.textarea,
                  errors.blurb && styles.inputError
                )}
                placeholder="update something the member likes to share…"
              />
              <CharacterCounter
                currentLength={formData.blurb?.length || 0}
                maxLength={blurbMaxLength}
                className={styles.characterCounter}
                style={{ marginBottom: "-8px" }}
              />

              {errors?.blurb && (
                <InputError id={aria.id("blurb")} error={errors.blurb} />
              )}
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
