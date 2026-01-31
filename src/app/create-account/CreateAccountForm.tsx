"use client"

import type DiscloseLevel from "@/interfaces/DiscloseLevel"
import type { WorkFields, Genres } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"

import classnames from "classnames"
import { useState, useEffect, useRef, useActionState, useMemo } from "react"
import Image from "next/image"

import { createAccountSchema } from "@/lib/validation/schemas"
import { passwordValidator } from "@/lib/validation/validators"

import { createAccount, type CreateAccountResult } from "./actions"

import FilterTree from "@/components/search/FilterTree"
import FlashMessage from "@/components/shared/FlashMessage"
import InfoBubble from "@/components/shared/InfoBubble"
import InputError from "@/components/form/InputError"
import LocationSearchField from "@/components/form/LocationSearchField"
import PrivacySelector from "@/app/member/profile-settings/PrivacySelector"
import SubmitButton from "@/components/form/SubmitButton"
import Password from "@/components/member/Password"

import clearSymbol from "../../../public/symbols/clearSymbol.svg"
import xSymbol from "../../../public/symbols/xSymbol.svg"

import styles from "@/components/form/Form.module.scss"
import profileStyles from "@/app/member/profile-settings/ProfileSettingsForm.module.scss"
import searchStyles from "@/components/search/search.module.scss"

interface CreateAccountProps {
  availableGenres: Genres
  availableWorkFields: WorkFields
  availablePronouns: string[]
  maxCatalogLimits: MaxCatalogLimits
  email?: string
}

interface CreateAccountFormData {
  first_name: string
  last_name: string
  nickname?: string
  display_name: string
  email: string
  password: string
  confirmPassword: string
  locations: Array<{ geo_id: string; name: string }>
  workfields: string[]
  genres?: string[]
  disclose: {
    firstName: DiscloseLevel
    lastName: DiscloseLevel
    nickname: DiscloseLevel
    email: DiscloseLevel
  }
}

const CreateAccountForm: React.FC<CreateAccountProps> = ({
  availableGenres,
  availableWorkFields,
  maxCatalogLimits,
  email = "placeholderemail@example.com",
}) => {
  const [formData, setFormData] = useState<CreateAccountFormData>({
    first_name: "",
    last_name: "",
    nickname: "",
    display_name: "",
    email: email,
    password: "",
    confirmPassword: "",
    locations: [],
    workfields: [],
    genres: [],
    disclose: {
      firstName: "members",
      lastName: "members",
      nickname: "members",
      email: "members",
    },
  })

  const [errors, setErrors] = useState<{ [key: string]: string[] | undefined }>(
    {}
  )

  const [locationsOpen, setLocationsOpen] = useState(false)
  const [workFieldsOpen, setWorkFieldsOpen] = useState(false)
  const [genresOpen, setGenresOpen] = useState(false)
  const [selectedWorkFields, setSelectedWorkFields] = useState<string[]>([])
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])

  const getFormDataForSubmission = () => {
    return {
      first_name: formData.first_name,
      last_name: formData.last_name,
      nickname: formData.nickname || null,
      display_name: formData.display_name,
      email: formData.email,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
      locations: formData.locations,
      workfields: formData.workfields,
      genres: formData.genres || null,
      disclose: {
        email: formData.disclose.email,
        firstName: formData.disclose.firstName,
        lastName: formData.disclose.lastName,
        nickname: formData.disclose.nickname,
      },
    }
  }

  // Bind the function that gets the current formData, not the formData itself
  // This ensures we always get the latest formData when the form is submitted
  const createAccountWithData = async (prevState: CreateAccountResult) => {
    const data = getFormDataForSubmission()
    return await createAccount(prevState, data)
  }
  const [state, formAction, pending] = useActionState(createAccountWithData, {
    success: false,
    errors: {},
    message: "",
  } satisfies CreateAccountResult)

  const locationRef = useRef<HTMLDivElement>(null)
  const workFieldsRef = useRef<HTMLDivElement>(null)
  const genresRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (state.success === false) {
      setErrors(state.errors)
    }
  }, [state])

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors && errors[name]) {
      errors[name] = undefined
      setErrors(errors)
    }
  }

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target

    // Validate based on field name using schema field validators
    if (name === "first_name") {
      const result = createAccountSchema.shape.first_name.safeParse(value)
      if (!result.success) {
        setErrors({
          ...errors,
          [name]: [result.error.issues[0]?.message || "invalid value"],
        })
      } else {
        // Clear error if valid
        if (errors[name]) {
          const newErrors = { ...errors }
          delete newErrors[name]
          setErrors(newErrors)
        }
      }
    } else if (name === "last_name") {
      const result = createAccountSchema.shape.last_name.safeParse(value)
      if (!result.success) {
        setErrors({
          ...errors,
          [name]: [result.error.issues[0]?.message || "invalid value"],
        })
      } else {
        // Clear error if valid
        if (errors[name]) {
          const newErrors = { ...errors }
          delete newErrors[name]
          setErrors(newErrors)
        }
      }
    } else if (name === "nickname") {
      const result = createAccountSchema.shape.nickname.safeParse(value)
      if (!result.success) {
        setErrors({
          ...errors,
          [name]: [result.error.issues[0]?.message || "invalid value"],
        })
      } else {
        // Clear error if valid
        if (errors[name]) {
          const newErrors = { ...errors }
          delete newErrors[name]
          setErrors(newErrors)
        }
      }
    } else if (name === "display_name") {
      const result = createAccountSchema.shape.display_name.safeParse(value)
      if (!result.success) {
        setErrors({
          ...errors,
          [name]: [result.error.issues[0]?.message || "invalid value"],
        })
      } else {
        // Clear error if valid
        if (errors[name]) {
          const newErrors = { ...errors }
          delete newErrors[name]
          setErrors(newErrors)
        }
      }
    } else if (name === "email") {
      const result = createAccountSchema.shape.email.safeParse(value)
      if (!result.success) {
        setErrors({
          ...errors,
          [name]: [result.error.issues[0]?.message || "invalid value"],
        })
      } else {
        // Clear error if valid
        if (errors[name]) {
          const newErrors = { ...errors }
          delete newErrors[name]
          setErrors(newErrors)
        }
      }
    } else if (name === "password") {
      const result = passwordValidator.safeParse(value)
      if (!result.success) {
        setErrors({
          ...errors,
          [name]: [result.error.issues[0]?.message || "invalid value"],
        })
      } else {
        // Clear password error if valid
        const newErrors = { ...errors }
        if (newErrors.password) {
          delete newErrors.password
        }
        // Check if confirmPassword matches if it has a value
        if (formData.confirmPassword) {
          const passwordMatchResult = createAccountSchema.safeParse({
            ...getFormDataForSubmission(),
            password: value,
            confirmPassword: formData.confirmPassword,
          })
          if (!passwordMatchResult.success) {
            const confirmPasswordError =
              passwordMatchResult.error.flatten().fieldErrors.confirmPassword
            if (confirmPasswordError) {
              newErrors.confirmPassword = confirmPasswordError
            }
          } else {
            // Clear confirmPassword error if they match
            if (newErrors.confirmPassword) {
              delete newErrors.confirmPassword
            }
          }
        }
        setErrors(newErrors)
      }
    } else if (name === "confirmPassword") {
      // Check if passwords match using the schema's refine validation
      if (!value) {
        // Clear error if field is empty
        const newErrors = { ...errors }
        if (newErrors.confirmPassword) {
          delete newErrors.confirmPassword
        }
        setErrors(newErrors)
      } else if (formData.password) {
        const passwordMatchResult = createAccountSchema.safeParse({
          ...getFormDataForSubmission(),
          password: formData.password,
          confirmPassword: value,
        })
        if (!passwordMatchResult.success) {
          const confirmPasswordError =
            passwordMatchResult.error.flatten().fieldErrors.confirmPassword
          if (confirmPasswordError) {
            setErrors({
              ...errors,
              [name]: confirmPasswordError,
            })
          }
        } else {
          // Clear error if they match
          const newErrors = { ...errors }
          if (newErrors.confirmPassword) {
            delete newErrors.confirmPassword
          }
          setErrors(newErrors)
        }
      }
    }
  }

  const handleDiscloseChange = (name: string, value: DiscloseLevel) => {
    setFormData({
      ...formData,
      disclose: { ...formData.disclose, [name]: value },
    })
  }

  const setLocations = (locations: Array<{ geo_id: string; name: string }>) => {
    setFormData({ ...formData, locations })
    errors.locations = undefined
    setErrors(errors)
  }

  const removeLocation = (index: number) => {
    setFormData({
      ...formData,
      locations: formData.locations.filter((_, i) => i !== index),
    })
  }

  const handleWorkFieldSelect = (selected: string[]) => {
    if (selected.length <= maxCatalogLimits.work_fields) {
      setSelectedWorkFields(selected)
      setFormData({ ...formData, workfields: selected })
      errors.workfields = undefined
      setErrors(errors)
    }
  }

  const handleGenreSelect = (selected: string[]) => {
    if (selected.length <= maxCatalogLimits.genres) {
      setSelectedGenres(selected)
      setFormData({ ...formData, genres: selected })
    }
  }

  const [flashKey, setFlashKey] = useState(0)
  const [hasSubmitted, setHasSubmitted] = useState(false)

  // Track when form is submitted by watching pending state
  useEffect(() => {
    if (pending) {
      setHasSubmitted(true)
    }
  }, [pending])

  useEffect(() => {
    // Only set errors if form was actually submitted
    if (hasSubmitted && state.success === false) {
      setErrors(state.errors)
    }
  }, [state, hasSubmitted])

  useEffect(() => {
    // re-trigger flash messages even if it's the same outcome, but only if submitted
    if (
      hasSubmitted &&
      (state.success || (state.success === false && state.errors))
    ) {
      setFlashKey((prev) => prev + 1)
    }
  }, [state, hasSubmitted])

  // Validate form data against schema
  const isFormValid = useMemo(() => {
    const dataToValidate = getFormDataForSubmission()
    const result = createAccountSchema.safeParse(dataToValidate)
    return result.success
  }, [formData])

  return (
    <div className={styles.formWrapper}>
      <form action={formAction} className={styles.formWrapper}>
        {/* First Name */}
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
            value={formData.first_name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={classnames(
              styles.input,
              errors.first_name && styles.inputError
            )}
            placeholder="first name"
          />
          {errors?.first_name && <InputError error={errors.first_name} />}
          <PrivacySelector
            value={formData.disclose.firstName}
            onChange={(value) => handleDiscloseChange("firstName", value)}
          />
        </div>

        {/* Last Name */}
        <div className={styles.formGroup}>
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
            value={formData.last_name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={classnames(
              styles.input,
              errors.last_name && styles.inputError
            )}
            placeholder="last name"
          />
          {errors?.last_name && <InputError error={errors.last_name} />}
          <PrivacySelector
            value={formData.disclose.lastName}
            onChange={(value) => handleDiscloseChange("lastName", value)}
          />
        </div>

        {/* Nickname */}
        <div className={styles.formGroup}>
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

        {/* Display / Artist Name */}
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="display_name" className={styles.label}>
              display / artist name<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              this is your primary listing name. please be aware that changing
              your display name will also change your profile link. you can
              change your display name only every 6 months!
            </InfoBubble>
          </div>
          <input
            type="text"
            id="display_name"
            name="display_name"
            value={formData.display_name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={classnames(
              styles.input,
              errors.display_name && styles.inputError
            )}
            placeholder="display / artist name"
          />
          {errors?.display_name && <InputError error={errors.display_name} />}
        </div>

        {/* Location */}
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
                    src={xSymbol}
                    alt="clear symbol"
                    className={profileStyles.removeTagButton}
                    width={15}
                    height={15}
                    onClick={() => removeLocation(index)}
                    style={{ filter: "brightness(0)" }}
                  />
                </div>
              ))}
            </div>
          )}
          {errors?.locations && <InputError error={errors.locations} />}
        </div>

        {/* Work Fields */}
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
                  style={{
                    fontSize: "14px",
                    color:
                      !!errors?.workfields && !workFieldsOpen
                        ? "#f82e65"
                        : "#3BC0A3",
                    fontWeight: "normal",
                    fontStyle: "italic",
                  }}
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
                    className={profileStyles.removeTagButton}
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

          {/* Music Genre */}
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
                  style={{
                    fontSize: "14px",
                    color: !!errors?.genres ? "#f82e65" : "#3BC0A3",
                    fontWeight: "normal",
                    fontStyle: "italic",
                  }}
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
                  className={classnames(
                    searchStyles.tag,
                    searchStyles.genreTag
                  )}
                >
                  <span>{genre}</span>
                  <Image
                    src={clearSymbol}
                    alt="clear symbol"
                    className={profileStyles.removeTagButton}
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

        {/* Email */}
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="email" className={styles.label}>
              email<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              you can choose whether you want to disclose your email address to
              other members [default setting], or only to the admins [private],
              or whether to show it in the contact section of your public
              profile [public].
            </InfoBubble>
          </div>
          <div>
            <b>{formData.email}</b>
          </div>
          <PrivacySelector
            value={formData.disclose.email}
            onChange={(value) => handleDiscloseChange("email", value)}
          />
        </div>

        {/* Password */}
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="password" className={styles.label}>
              password<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              choose a strong password for your account. minimum length is 8
              characters.
            </InfoBubble>
          </div>
          <Password
            name="password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="enter password"
            error={!!errors?.password}
          />
          {errors?.password && <InputError error={errors.password} />}
        </div>

        {/* Confirm Password */}
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="confirmPassword" className={styles.label}>
              confirm password<span className={styles.asterisk}>*</span>
            </label>
          </div>
          <Password
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="confirm password"
            error={!!errors?.confirmPassword}
          />
          {errors?.confirmPassword && (
            <InputError error={errors.confirmPassword} />
          )}
        </div>

        <FlashMessage key={`success-${flashKey}`} isVisible={state.success}>
          account created successfully. please check your email for
          verification.
        </FlashMessage>

        <FlashMessage
          key={`errors-${flashKey}`}
          isVisible={
            hasSubmitted &&
            state.success === false &&
            Object.keys(state.errors).length > 0
          }
          variant="error"
        >
          there were some errors with your form
        </FlashMessage>

        <div>
          <p style={{ marginBottom: 0 }}>
            all information can be updated later in the profile and account
            settings
          </p>
        </div>

        <SubmitButton
          disabled={pending || !isFormValid}
          value={pending ? "creating account" : "create account"}
          className={styles.submitButton}
        />
      </form>
    </div>
  )
}

export default CreateAccountForm
