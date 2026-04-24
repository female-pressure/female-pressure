"use client"

import type DiscloseLevel from "@/interfaces/DiscloseLevel"
import type { Disclosure } from "@/interfaces/models/members"
import type { WorkFields, Genres } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"

import classnames from "classnames"
import { useState, useEffect, useRef, useActionState, useMemo } from "react"
import { useRouter } from "next/navigation"
import React from "react"
import Cookies from "js-cookie"

import { createAccountSchema } from "@/lib/validation/schemas"
import { passwordValidator } from "@/lib/validation/validators"

import { useClickOutside } from "@/hooks/useClickOutside"
import { createAccountAction, type CreateAccountResult } from "./actions"

import FilterTree from "@/components/search/FilterTree"
import InfoBubble from "@/components/shared/InfoBubble"
import InputError from "@/components/form/InputError"
import LocationSearchField from "@/components/form/LocationSearchField"
import PrivacySelector from "@/app/member/profile-settings/PrivacySelector"
import SubmitButton from "@/components/form/SubmitButton"
import Password from "@/components/member/Password"
import TagList from "@/components/form/TagList"

import styles from "@/components/form/Form.module.scss"
import profileStyles from "@/app/member/profile-settings/ProfileSettingsForm.module.scss"
import searchStyles from "@/components/search/search.module.scss"

interface CreateAccountProps {
  availableGenres: Genres
  availableWorkFields: WorkFields
  availablePronouns: string[]
  maxCatalogLimits: MaxCatalogLimits
  token: string
  email: string
  first_name: string
  last_name: string
  display_name: string
  disclose: Omit<Disclosure, "phone" | "pronouns" | "blurb">
}

interface CreateAccountFormData {
  token: string
  first_name: string
  last_name: string
  nickname: string
  display_name: string
  password: string
  confirmPassword: string
  locations: Array<{ geo_id: string; name: string }>
  workfields: string[]
  genres: string[]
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
  disclose,
  maxCatalogLimits,
  token,
  email,
  first_name,
  last_name,
  display_name,
}) => {
  const router = useRouter()

  const [formData, setFormData] = useState<CreateAccountFormData>({
    token,
    first_name,
    last_name,
    display_name,
    nickname: "",
    password: "",
    confirmPassword: "",
    locations: [],
    workfields: [],
    genres: [],
    disclose,
  })
  const [locationsOpen, setLocationsOpen] = useState(false)
  const [workFieldsOpen, setWorkFieldsOpen] = useState(false)
  const [genresOpen, setGenresOpen] = useState(false)
  const [selectedWorkFields, setSelectedWorkFields] = useState<string[]>([])
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])
  const [errors, setErrors] = useState<{ [key: string]: string[] | undefined }>(
    {}
  )

  // set nickname and genres to null, if they are empty
  // for the database to understand, that these respective records need not be
  // created
  const getFormDataForSubmission = () => ({
    ...formData,
    nickname: formData.nickname || null,
    token,
  })

  // Bind the function that gets the current formData, not the formData itself
  // This ensures we always get the latest formData when the form is submitted
  const createAccountWithData = async (prevState: CreateAccountResult) => {
    const data = getFormDataForSubmission()
    return await createAccountAction(prevState, data)
  }
  const [state, formAction, pending] = useActionState(createAccountWithData, {
    success: false,
    errors: {},
  } satisfies CreateAccountResult)
  const locationRef = useRef<HTMLDivElement>(null)
  const workFieldsRef = useRef<HTMLDivElement>(null)
  const genresRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (state.success) {
      const greetingName = formData.nickname || formData.first_name
      setErrors({})
      Cookies.set("welcome", `${token}-${greetingName}`)
      router.push(`/create-account?token=${token}`)
    } else if (Object.keys(state.errors).length > 0) {
      setErrors(state.errors)
    }
  }, [state])

  useClickOutside(
    [locationRef, workFieldsRef, genresRef],
    [
      () => setLocationsOpen(false),
      () => setWorkFieldsOpen(false),
      () => setGenresOpen(false),
    ],
    [locationsOpen, workFieldsOpen, genresOpen]
  )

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

  const isFormValid = useMemo(() => {
    const dataToValidate = getFormDataForSubmission()
    const result = createAccountSchema.safeParse(dataToValidate)
    return result.success
  }, [JSON.stringify(formData)])

  return (
    <div className={styles.formWrapper}>
      <form action={formAction} className={styles.formWrapper}>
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

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="display_name" className={styles.label}>
              display / artist name<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              this is your primary listing name and the basis for your profile
              link. you can only change it every 6 months.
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
          <TagList
            items={formData.locations.map((l, i) => ({
              key: String(i),
              label: l.name,
            }))}
            tagStyle={searchStyles.locationTag}
            onRemove={removeLocation}
          />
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
          <TagList
            items={selectedWorkFields.map((f) => ({ key: f, label: f }))}
            tagStyle={searchStyles.workFieldTag}
            onRemove={(i) =>
              handleWorkFieldSelect(
                selectedWorkFields.filter((_, idx) => idx !== i)
              )
            }
          />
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
          <TagList
            items={selectedGenres.map((g) => ({ key: g, label: g }))}
            tagStyle={searchStyles.genreTag}
            onRemove={(i) =>
              handleGenreSelect(selectedGenres.filter((_, idx) => idx !== i))
            }
          />
          {errors?.genres && <InputError error={errors.genres} />}
        </div>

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
          <div>{email}</div>
          <PrivacySelector
            value={formData.disclose.email}
            onChange={(value) => handleDiscloseChange("email", value)}
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="password" className={styles.label}>
              password<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              the minimum password length is 8 characters.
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

        <div>
          <div>
            all information can be updated later in the profile settings and
            account settings.
          </div>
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
