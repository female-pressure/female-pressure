"use client"

import type { BookingContact, Member } from "@/interfaces/models/members"
import type { WorkFields, Genres } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"
import type DiscloseLevel from "@/interfaces/DiscloseLevel"
import type FormError from "@/interfaces/FormError"

import classnames from "classnames"
import { startTransition, useState, useEffect, useRef, useMemo } from "react"
import Image from "next/image"

import { deleteKey } from "@/lib/object"
import {
  aliasMatchesDisplayNameError,
  invalidUrlError,
  nonEmptyNameError,
} from "@/lib/validation/errorMessages"
import { memberProfileSettingsSchema } from "@/lib/validation/schemas"
import { profileSettingsValidators as fieldValidators } from "../../../lib/validation/validators"

import { useResettableActionState } from "@/hooks/action"
import { update } from "./actions"

import AddableField from "@/components/form/AddableField"
import BookingContactGroup from "@/components/form/BookingContactGroup"
import CharacterCounter from "@/components/form/CharacterCounter"
import CustomSelect from "@/components/form/CustomSelect"
import FilterTree from "@/components/search/FilterTree"
import FlashMessage from "@/components/shared/FlashMessage"
import InfoBubble from "@/components/shared/InfoBubble"
import InputError from "@/components/form/InputError"
import LocationSearchField from "@/components/form/LocationSearchField"
import ProfileUrlCopy from "@/components/shared/ProfileUrlCopy"
import SubmitButton from "@/components/form/SubmitButton"
import WebLinkGroupField from "@/components/form/WebLinkGroupField"
import PrivacySelector from "./PrivacySelector"

import clearSymbol from "../../../../public/symbols/clearSymbol.svg"

import styles from "@/components/form/Form.module.scss"
import searchStyles from "@/components/search/search.module.scss"
import profileStyles from "./ProfileSettingsForm.module.scss"

type FormState = "success" | "validation-error" | "backend-error" | null

interface ProfileSettingsFormProps {
  profile: Member
  availableGenres: Genres
  availablePronouns: string[]
  availableWorkFields: WorkFields
  maxCatalogLimits: MaxCatalogLimits
}

const ProfileSettingsForm = ({
  profile,
  availableGenres,
  availablePronouns,
  availableWorkFields,
  maxCatalogLimits,
}: ProfileSettingsFormProps) => {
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

  const updateWithAdditionalData = update.bind(null, formData, maxCatalogLimits)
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
    setFormData({ ...formData, ...state.profile })
  }, [JSON.stringify(state.profile)])

  useEffect(() => {
    if (state.errors) {
      setErrors(state.errors)
    }
  }, [JSON.stringify(state.errors)])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        locationRef.current &&
        !locationRef.current.contains(event.target as Node)
      ) {
        setLocationsOpen(false)
      }
      if (
        workFieldsRef.current &&
        !workFieldsRef.current.contains(event.target as Node)
      ) {
        setWorkFieldsOpen(false)
      }
      if (
        genresRef.current &&
        !genresRef.current.contains(event.target as Node)
      ) {
        setGenresOpen(false)
      }
    }
    if (locationsOpen || workFieldsOpen || genresOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    } else {
      document.removeEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [locationsOpen, workFieldsOpen, genresOpen])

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

  return (
    <div className={profileStyles.memberSettings}>
      <form action={formAction} className={styles.formWrapper}>
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="display_name" className={styles.label}>
              display / artist name<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              this is your primary listing name. if you want to change it,
              please go to your account settings. changing your display name
              will also change the link to your public profile.
            </InfoBubble>
          </div>
          <div>
            <p className={styles.displayNameText}>{profile.display_name}</p>
            <ProfileUrlCopy slug={profile.slug} />
          </div>
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="email" className={styles.label}>
              email<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              this is the email associated with your account. if you want to
              change it, please go to your account settings. <br />
              <br />
              you can choose whether you want to disclose your email address to
              other members [default setting], or only to the admins [private],
              or whether to show it in the contact section of your public
              profile [public].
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
          {errors?.discloseEmail && <InputError error={errors.discloseEmail} />}
        </div>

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
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.label}>in bands</label>
            <InfoBubble>
              you can add up to {maxCatalogLimits.bands} bands or performance
              groups you are part of. the maximum length of a name is 50
              characters.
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

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="location" className={styles.label}>
              location<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              you can add up to {maxCatalogLimits.locations} locations and you
              must have at least one. the first location is where you are
              primarily based at.
            </InfoBubble>
          </div>
          <LocationSearchField
            ref={locationRef}
            locations={formData.locations}
            setLocations={setLocations}
            isDropdownOpen={locationsOpen}
            setIsDropdownOpen={setLocationsOpen}
            placeholder={
              formData.locations.length >= maxCatalogLimits.locations
                ? "maximum number of locations reached"
                : formData.locations.length === 0
                  ? "please select at least one location."
                  : `search and select max. ${maxCatalogLimits.locations} cities`
            }
            hasError={!!errors?.locations}
            disabled={formData.locations.length >= maxCatalogLimits.locations}
          />
          {formData.locations && formData.locations.length > 0 && (
            <div className={profileStyles.tagContainer}>
              {formData.locations.map((location, index) => (
                <div
                  key={index}
                  className={classnames(
                    searchStyles.tag,
                    searchStyles.locationTag
                  )}
                >
                  <span>{location.name}</span>
                  <Image
                    src={clearSymbol}
                    alt="clear symbol"
                    className={classnames(searchStyles.removeTagButton)}
                    width={15}
                    height={15}
                    onClick={() => removeLocation(index)}
                  />
                </div>
              ))}
            </div>
          )}
          {errors?.locations && <InputError error={errors.locations} />}
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.label}>
              work fields<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              you can add up to {maxCatalogLimits.work_fields} work fields to
              your profile and you must have at least one.
            </InfoBubble>
          </div>
          <div
            ref={workFieldsRef}
            className={profileStyles.workFieldsContainer}
          >
            <FilterTree
              title="work field"
              header={
                <span
                  className={classnames(
                    profileStyles.filterTreeHeader,
                    !!errors?.workfields &&
                      !workFieldsOpen &&
                      profileStyles.filterTreeHeaderError
                  )}
                >
                  {workFieldsOpen
                    ? `you have selected ${selectedWorkFields.length} of ${maxCatalogLimits.work_fields} work fields`
                    : selectedWorkFields.length >= maxCatalogLimits.work_fields
                      ? "maximum number of work fields reached"
                      : selectedWorkFields.length === 0
                        ? "please select at least one work field."
                        : `choose max. ${maxCatalogLimits.work_fields} work fields`}
                </span>
              }
              isMobileModal={true}
              selectedCount={selectedWorkFields.length}
              maxLimit={maxCatalogLimits.work_fields}
              isOpen={workFieldsOpen}
              toggleOpen={() => setWorkFieldsOpen(!workFieldsOpen)}
              isParentSelectable={false}
              availableFilters={availableWorkFields}
              selectedParents={selectedWorkFields}
              selectedChildren={selectedWorkFields}
              setSelectedParents={handleWorkFieldSelect}
              setSelectedChildren={handleWorkFieldSelect}
              resultCount={selectedWorkFields.length}
              hasError={!!errors?.workfields}
            />
          </div>
          {selectedWorkFields.length > 0 && (
            <div className={profileStyles.tagContainer}>
              {selectedWorkFields.map((field) => (
                <div
                  key={field}
                  className={classnames(
                    searchStyles.tag,
                    searchStyles.workFieldTag
                  )}
                >
                  <span>{field}</span>
                  <Image
                    src={clearSymbol}
                    alt="clear symbol"
                    className={searchStyles.removeTagButton}
                    width={15}
                    height={15}
                    onClick={() => {
                      const newSelection = selectedWorkFields.filter(
                        (f) => f !== field
                      )
                      handleWorkFieldSelect(newSelection)
                    }}
                  />
                </div>
              ))}
            </div>
          )}
          {errors?.workfields && <InputError error={errors.workfields} />}

          <br />

          <div className={styles.labelGroup}>
            <label className={styles.label}>music genres</label>
            <InfoBubble>
              you can add up to {maxCatalogLimits.genres} music genres to your
              profile.
            </InfoBubble>
          </div>
          <div ref={genresRef} className={profileStyles.genresContainer}>
            <FilterTree
              title="music genre"
              header={
                <span
                  className={classnames(
                    profileStyles.filterTreeHeader,
                    !!errors?.genres && profileStyles.filterTreeHeaderError
                  )}
                >
                  {genresOpen
                    ? `you have selected ${selectedGenres.length} of ${maxCatalogLimits.genres} music genres`
                    : selectedGenres.length >= maxCatalogLimits.genres
                      ? "maximum number of music genres reached"
                      : `choose max. ${maxCatalogLimits.genres} music genres`}
                </span>
              }
              isMobileModal={true}
              selectedCount={selectedGenres.length}
              maxLimit={maxCatalogLimits.genres}
              isOpen={genresOpen}
              toggleOpen={() => setGenresOpen(!genresOpen)}
              isParentSelectable={true}
              availableFilters={availableGenres}
              selectedParents={selectedGenres}
              selectedChildren={selectedGenres}
              setSelectedParents={handleGenreSelect}
              setSelectedChildren={handleGenreSelect}
              resultCount={selectedGenres.length}
              hasError={!!errors?.genres}
            />
          </div>
          {selectedGenres.length > 0 && (
            <div className={profileStyles.tagContainer}>
              {selectedGenres.map((genre) => (
                <div
                  key={genre}
                  className={`${searchStyles.tag} ${searchStyles.genreTag}`}
                >
                  <span>{genre}</span>
                  <Image
                    src={clearSymbol}
                    alt="clear symbol"
                    className={searchStyles.removeTagButton}
                    width={15}
                    height={15}
                    onClick={() => {
                      const newSelection = selectedGenres.filter(
                        (g) => g !== genre
                      )
                      handleGenreSelect(newSelection)
                    }}
                  />
                </div>
              ))}
            </div>
          )}
          {errors?.genres && <InputError error={errors.genres} />}
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.label}>
              web links<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              you can add up to {maxCatalogLimits.links} links to your profile
              and you must have at least one.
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
              you can add up to {maxCatalogLimits.affiliations} affiliations to
              your name. this can be a crew or collective you are part of, a
              record label, an agency etc. the maximum length of a name is 50
              characters.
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
          {errors?.affiliations && <InputError error={errors.affiliations} />}
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.label}>booking contact</label>
            <InfoBubble>
              you can add up to {maxCatalogLimits.booking_contacts} booking
              contacts for different regions or projects.
              <br />
              <br />
              each contact must include the agent or agency name and one of the
              following: link, email address, or phone number.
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

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="first_name" className={styles.label}>
              first name<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              you can choose whether you want to disclose your first name to
              other members [default setting], only to the admins [private], or
              whether to show it on your public profile [public]. the maximum
              length of a name is 50 characters.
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

          <br />

          <div className={styles.labelGroup}>
            <label htmlFor="nickname" className={styles.label}>
              nickname
            </label>
            <InfoBubble>
              you can choose whether you want to disclose your nickname to other
              members [default setting], only to the admins [private], or
              whether to show it on your public profile [public]. the maximum
              length of a name is 50 characters.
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
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="pronouns" className={styles.label}>
              pronouns
            </label>
            <InfoBubble>
              you can select the set of pronouns you want other people to use
              when they talk or write about you. <br />
              <br />
              you can choose whether you want to disclose your pronouns to other
              members [default setting], only to the admins [private], or
              whether to show them on your public profile [public].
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

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="phone" className={styles.label}>
              phone number
            </label>
            <InfoBubble>
              please enter the phone number in international format, starting
              with + followed by your country code [e.g. +43 1 10000]. only the
              plus sign, numbers, and spaces are allowed. <br />
              <br />
              you can choose whether you want to disclose your phone number to
              other members [default setting], only to the admins [private], or
              whether to show it in the contact section of your public profile
              [public].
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

        <div className={styles.labelGroup}>
          <label htmlFor="blurb" className={styles.label}>
            blurb
          </label>
          <InfoBubble>
            this is a place for a short message or personal note, whether to
            other members, to the admins, or just to yourself. you may also use
            it as a brief description on your public profile.
            <br />
            <br />
            the maximum length is 303 characters.
            <br />
            <br />
            you can choose who can see your blurb: all members [default], only
            admins [private], or everyone [public].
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

        <FlashMessage
          isVisible={flashMessage !== null}
          variant={flashMessage?.variant}
          callback={() => setFormState(null)}
        >
          {flashMessage?.message}
        </FlashMessage>

        <SubmitButton
          disabled={isFormPending || !isFormValid || !hasFormChanged}
          value={isFormPending ? "saving" : "save changes"}
          className={styles.submitButton}
        />
      </form>
    </div>
  )
}

export default ProfileSettingsForm
