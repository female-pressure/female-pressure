"use client"

import type { Member } from "@/interfaces/Member"
import type { WorkFields, Genres } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"
import type DiscloseLevel from "@/interfaces/DiscloseLevel"

import classnames from "classnames"
import { startTransition, useState, useEffect, useMemo, useRef } from "react"
import React from "react"

import { deleteKey } from "@/lib/object"
import {
  invalidUrlError,
  profileLockedMessage,
} from "@/lib/validation/errorMessages"
import {
  memberProfileSettingsSchema,
  adminOnlyProfileSettingsSchema,
  profileEntryNameSchema,
  blurbMaxLength,
  nameMaxLength,
} from "@/lib/validation/schemas"
import { useScrollToField } from "@/hooks/useScrollToField"
import { useLockRecheck } from "@/hooks/useLockRecheck"
import { useRefreshWhenVisible } from "@/hooks/useRefreshWhenVisible"
import { useRouter } from "next/navigation"
import { fieldsWithDuplicates } from "@/lib/validation/duplicates"

import { useResettableActionState } from "@/hooks/action"
import { useProfileFormFields } from "@/hooks/useProfileFormFields"
import { update } from "./actions"

import AddableField from "@/components/form/AddableField"
import AffiliationGroupField from "@/components/form/AffiliationGroupField"
import BookingContactGroup from "@/components/form/BookingContactGroup"
import CharacterCounter from "@/components/form/CharacterCounter"
import CustomSelect from "@/components/form/CustomSelect"
import LocationsField from "@/components/form/LocationsField"
import WorkFieldsAndGenresField from "@/components/form/WorkfieldsAndGenresField"
import FieldLinkList from "@/components/form/FieldLinkList"
import FlashMessage from "@/components/shared/FlashMessage"
import FloatingMessage from "@/components/shared/FloatingMessage"
import InfoBubble from "@/components/shared/InfoBubble"
import InputError, { fieldAria } from "@/components/form/InputError"
import ProfileUrlCopy from "@/components/shared/ProfileUrlCopy"
import SubmitButton from "@/components/form/SubmitButton"
import WebLinkGroupField from "@/components/form/WebLinkGroupField"
import PrivacySelector from "./PrivacySelector"

import styles from "@/components/form/Form.module.scss"
import profileStyles from "./ProfileSettingsForm.module.scss"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"

const aria = fieldAria("profile")

type FormState = "success" | "validation-error" | "backend-error" | null

interface ProfileSettingsFormProps {
  profile: Member
  availableGenres: Genres
  availablePronouns: string[]
  availableWorkFields: WorkFields
  maxCatalogLimits: MaxCatalogLimits
  isLocked?: boolean
  mediaDomains: MediaDomain[]
}

const ProfileSettingsForm = ({
  profile,
  availableGenres,
  availablePronouns,
  availableWorkFields,
  maxCatalogLimits,
  isLocked = false,
  mediaDomains,
}: ProfileSettingsFormProps) => {
  const isAdminOnly = profile.memberStatus === "admin_only"
  const router = useRouter()
  // the lock is read on page load: recheck on return to the tab
  useRefreshWhenVisible(() => {
    if (isLocked) {
      router.refresh()
    }
  })
  useLockRecheck(isLocked, true)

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
    lastNameValidator: memberProfileSettingsSchema.shape.lastName,
  })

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

  const updateWithAdditionalData = update.bind(null, formData)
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
  }, [formState, resultCount])

  useEffect(() => {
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

  // keyed on the save, not on the errors: a field cleared on blur has to be
  // outlined again when the next save fails in exactly the same way
  useEffect(() => {
    if (state.errors) {
      setErrors(state.errors)
      scrollToFirstField(Object.keys(state.errors))
    }
  }, [state])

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

  // so the note by the save button can name them: a value nobody focuses (a
  // legacy profile, autofill) would otherwise leave the button off unexplained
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

  // captured on the first render: what was invalid when the page opened
  const [invalidOnLoad] = useState(() => invalidFields)

  // the banner is only about the profile as loaded: a field broken while editing
  // must not raise it (the page would jump mid-keystroke); a fixed one drops out
  const loadProblems = invalidFields.filter((field) =>
    invalidOnLoad.includes(field)
  )

  const hasFormChanged = useMemo(() => {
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

  // mirrors the unique indexes on names, so the save button stays off rather
  // than the save failing on a constraint
  const duplicateFields = useMemo(
    () => fieldsWithDuplicates(formData),
    [formData]
  )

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
      <form ref={formRef} action={formAction} className={styles.formWrapper}>
        {isLocked && <FloatingMessage>{profileLockedMessage}</FloatingMessage>}
        {!isLocked && loadProblems.length > 0 && (
          <FloatingMessage>
            please check the following before you can save changes:{" "}
            <FieldLinkList
              fields={loadProblems}
              onSelect={scrollToField}
              className="clickLink"
            />
          </FloatingMessage>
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
              <label className={styles.label}>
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
              <p className={styles.displayNameText}>{profile.displayName}</p>
              {!isAdminOnly && <ProfileUrlCopy slug={profile.slug} />}
            </div>
          </div>

          {!isAdminOnly && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup} data-field="aliases">
                <label className={styles.label}>aliases</label>
                <InfoBubble>
                  you can add up to {maxCatalogLimits.aliases} aliases / other
                  artist names you use. the maximum length of a name is{" "}
                  {nameMaxLength} characters.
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
          {!isAdminOnly && (
            <div className={styles.formGroup}>
              <div className={styles.labelGroup} data-field="bands">
                <label className={styles.label}>in bands</label>
                <InfoBubble>
                  you can add up to {maxCatalogLimits.bands} bands or
                  performance groups you are part of. the maximum length of a
                  name is {nameMaxLength} characters.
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
            refusedRow={refusedRow}
          />

          <div className={styles.formGroup}>
            <div className={styles.labelGroup} data-field="links">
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
              mediaDomains={mediaDomains}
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
              refusedRow={refusedRow?.links}
              errorId={aria.id("links")}
            />
            {errors?.links && (
              <InputError
                id={aria.id("links")}
                /* invalid-url errors show next to each link instead */
                error={errors.links.filter((e) => e !== invalidUrlError)}
              />
            )}
          </div>

          <div className={styles.formGroup}>
            <div className={styles.labelGroup} data-field="affiliations">
              <label className={styles.label}>affiliations</label>
              <InfoBubble>
                you can add up to {maxCatalogLimits.affiliations} affiliations
                to your name. this can be a crew or collective you are part of,
                a record label, an agency etc. the maximum length of a name is{" "}
                {nameMaxLength} characters.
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

          {!isAdminOnly && (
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
              {isAdminOnly ? (
                <InfoBubble>
                  this info is only shown to other admins.
                </InfoBubble>
              ) : (
                <InfoBubble>
                  you can choose whether you want to disclose your first name to
                  other members [default setting], only to the admins [private],
                  or whether to show it on your public profile [public]. the
                  maximum length of a name is {nameMaxLength} characters.
                </InfoBubble>
              )}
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
            {!isAdminOnly && (
              <PrivacySelector
                value={formData.disclose.firstName}
                onChange={(value) => handleDiscloseChange("firstName", value)}
              />
            )}

            <br />
            {isAdminOnly && <br />}

            <div className={styles.labelGroup} data-field="lastName">
              <label htmlFor="lastName" className={styles.label}>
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
                  maximum length of a name is {nameMaxLength} characters.
                </InfoBubble>
              )}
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
            {!isAdminOnly && (
              <PrivacySelector
                value={formData.disclose.lastName}
                onChange={(value) => handleDiscloseChange("lastName", value)}
              />
            )}

            <br />
            {isAdminOnly && <br />}

            <div className={styles.labelGroup} data-field="nickname">
              <label htmlFor="nickname" className={styles.label}>
                nickname
              </label>
              {isAdminOnly ? (
                <InfoBubble>
                  this info is only shown to other admins.
                </InfoBubble>
              ) : (
                <InfoBubble>
                  a familiar or short name people use for you. you can choose
                  whether you want to disclose your nickname to other members
                  [default setting], only to the admins [private], or whether to
                  show it on your public profile [public]. the maximum length of
                  a name is {nameMaxLength} characters.
                </InfoBubble>
              )}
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
              <InputError id={aria.id("nickname")} error={errors.nickname} />
            )}
            {!isAdminOnly && (
              <PrivacySelector
                value={formData.disclose.nickname}
                onChange={(value) => handleDiscloseChange("nickname", value)}
              />
            )}
          </div>

          <div className={styles.formGroup}>
            <div className={styles.labelGroup} data-field="pronouns">
              <label id={aria.labelId("pronouns")} className={styles.label}>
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
              labelId={aria.labelId("pronouns")}
              optionListMaxHeight={500}
            />
            {errors?.pronouns && (
              <InputError id={aria.id("pronouns")} error={errors.pronouns} />
            )}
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
                <label className={styles.label}>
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
                <InputError
                  id={aria.id("discloseEmail")}
                  error={errors.discloseEmail}
                />
              )}
            </div>
          )}

          <div className={styles.formGroup}>
            <div className={styles.labelGroup} data-field="phone">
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
              placeholder="add your phone number"
            />
            {errors?.phone && (
              <InputError id={aria.id("phone")} error={errors.phone} />
            )}
            {!isAdminOnly && (
              <PrivacySelector
                value={formData.disclose.phone}
                onChange={(value) => handleDiscloseChange("phone", value)}
              />
            )}
          </div>

          <div className={styles.labelGroup} data-field="blurb">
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
                the maximum length is {blurbMaxLength} characters.
                <br />
                <br />
                you can choose who can see your blurb: all members [default],
                only admins [private], or everyone [public].
              </InfoBubble>
            )}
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
            placeholder="write something you’d like to share…"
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
          {!isAdminOnly && (
            <PrivacySelector
              value={formData.disclose.blurb}
              onChange={(value) => handleDiscloseChange("blurb", value)}
            />
          )}

          <FlashMessage
            // remounted per result, so the timer restarts with the new message
            key={resultCount}
            isVisible={flashMessage !== null}
            variant={flashMessage?.variant}
            callback={() => setFormState(null)}
          >
            {flashMessage?.message}
          </FlashMessage>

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
