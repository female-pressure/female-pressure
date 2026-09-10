"use client"

import type DiscloseLevel from "@/interfaces/DiscloseLevel"
import type { Disclosure } from "@/interfaces/models/members"
import type { WorkFields, Genres } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"
import type FormError from "@/interfaces/FormError"

import classnames from "classnames"
import {
  useState,
  useEffect,
  useRef,
  useActionState,
  useMemo,
  startTransition,
} from "react"
import { useRouter } from "next/navigation"
import React from "react"
import Cookies from "js-cookie"

import { createAccountSchema } from "@/lib/validation/schemas"
import { passwordValidator } from "@/lib/validation/validators"
import { deleteKey } from "@/lib/object"

import { useClickOutside } from "@/hooks/useClickOutside"
import { useScrollToField } from "@/hooks/useScrollToField"
import { createAccountAction, type CreateAccountResult } from "./actions"
import { slugPreview } from "@/lib/actions/slugPreview"

import InfoBubble from "@/components/shared/InfoBubble"
import InputError from "@/components/form/InputError"
import LocationsField from "@/components/form/LocationsField"
import WorkFieldsAndGenresField from "@/components/form/WorkfieldsAndGenresField"
import PrivacySelector from "@/app/member/profile-settings/PrivacySelector"
import SubmitButton from "@/components/form/SubmitButton"
import Password from "@/components/member/Password"

import styles from "@/components/form/Form.module.scss"

interface CreateAccountProps {
  initialWorkFields: string[]
  availableGenres: Genres
  availableWorkFields: WorkFields
  maxCatalogLimits: MaxCatalogLimits
  slugChangeInterval: string
  token: string
  memberId: number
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
  initialWorkFields,
  availableGenres,
  availableWorkFields,
  disclose,
  maxCatalogLimits,
  slugChangeInterval,
  token,
  memberId,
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
    workfields: initialWorkFields,
    genres: [],
    disclose,
  })
  const [locationsOpen, setLocationsOpen] = useState(false)
  const [workFieldsOpen, setWorkFieldsOpen] = useState(false)
  const [genresOpen, setGenresOpen] = useState(false)
  const [selectedWorkFields, setSelectedWorkFields] =
    useState<string[]>(initialWorkFields)
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])
  const [errors, setErrors] = useState<FormError>({})

  const [previewSlug, setPreviewSlug] = useState<string | null>(null)
  const [slugNotice, setSlugNotice] = useState<string | null>(null)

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
  const formRef = useRef<HTMLFormElement>(null)
  const { scrollToFirstField } = useScrollToField(formRef)

  useEffect(() => {
    if (state.success) {
      const greetingName = formData.nickname || formData.first_name
      setErrors({})
      Cookies.set("welcome", `${token}-${greetingName}`)
      router.push(`/create-account?token=${token}`)
    } else if (Object.keys(state.errors).length > 0) {
      setErrors(state.errors)
      scrollToFirstField(Object.keys(state.errors))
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
      deleteKey(errors, name)
      setErrors(errors)
    }
    // any edit to the display name invalidates the current slug preview
    if (name === "display_name") {
      setPreviewSlug(null)
      setSlugNotice(null)
    }
  }

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target

    if (name === "first_name") {
      const result = createAccountSchema.shape.first_name.safeParse(value)
      if (!result.success) {
        setErrors({
          ...errors,
          [name]: [result.error.issues[0]?.message || "invalid value"],
        })
      } else {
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
        const newErrors = { ...errors }
        if (newErrors.password) {
          delete newErrors.password
        }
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
            if (newErrors.confirmPassword) {
              delete newErrors.confirmPassword
            }
          }
        }
        setErrors(newErrors)
      }
    } else if (name === "confirmPassword") {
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
          const newErrors = { ...errors }
          if (newErrors.confirmPassword) {
            delete newErrors.confirmPassword
          }
          setErrors(newErrors)
        }
      }
    }
  }

  const handlePreviewSlug = () => {
    const value = formData.display_name.trim()
    if (!value) {
      return
    }

    // don't preview if the display name itself is invalid
    const result = createAccountSchema.shape.display_name.safeParse(value)
    if (!result.success) {
      setErrors({
        ...errors,
        display_name: [result.error.issues[0]?.message || "invalid value"],
      })
      return
    }

    startTransition(async () => {
      const [slug, error, notice] = await slugPreview(memberId, value)
      if (error) {
        setErrors({ ...errors, ...error })
        setPreviewSlug(null)
        setSlugNotice(null)
        return
      }
      setPreviewSlug(slug)
      setSlugNotice(notice)
    })
  }

  const handleDisplayNameKeyEvent = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key !== "Enter") {
      return
    }
    e.preventDefault()
    e.stopPropagation()
    handlePreviewSlug()
  }

  const handleDiscloseChange = (name: string, value: DiscloseLevel) => {
    setFormData({
      ...formData,
      disclose: { ...formData.disclose, [name]: value },
    })
  }

  const setLocations = (locations: Array<{ geo_id: string; name: string }>) => {
    setFormData({ ...formData, locations })
    setErrors(deleteKey(errors, "locations"))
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
      setErrors(deleteKey(errors, "workfields"))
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
      <form
        ref={formRef}
        action={formAction}
        className={styles.formWrapper}
        autoComplete="off"
      >
        {/* Hidden dummy field to prevent browser autofill */}
        <input
          type="password"
          name="fakePassword"
          autoComplete="new-password"
          style={{ display: "none" }}
        />

        <div className={styles.formGroup}>
          <div className={styles.labelGroup} data-field="display_name">
            <label htmlFor="display_name" className={styles.label}>
              display / artist name<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              this is your primary listing name and the basis for your profile
              link. you can only change it every {slugChangeInterval}.
            </InfoBubble>
          </div>
          <input
            type="text"
            id="display_name"
            autoComplete="off"
            name="display_name"
            value={formData.display_name}
            onChange={handleChange}
            onBlur={handleBlur}
            onKeyDown={handleDisplayNameKeyEvent}
            className={classnames(
              styles.input,
              errors.display_name && styles.inputError
            )}
            placeholder="display / artist name"
          />
          {errors?.display_name && <InputError error={errors.display_name} />}
          <button
            type="button"
            className={classnames(styles.submitButton, styles.accountSettings)}
            onClick={handlePreviewSlug}
          >
            preview profile url
          </button>
          {previewSlug && (
            <p className={styles.slugPreview}>
              femalepressure.net/p/{previewSlug}
            </p>
          )}
          {slugNotice && (
            <div style={{ marginBottom: "20px" }}>{slugNotice}</div>
          )}
        </div>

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
          <div className={styles.labelGroup} data-field="first_name">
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
            autoComplete="off"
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
          <div className={styles.labelGroup} data-field="last_name">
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
            autoComplete="off"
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
          <div className={styles.labelGroup} data-field="nickname">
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
            autoComplete="off"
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
            <label className={styles.label}>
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
          <div className={styles.labelGroup} data-field="password">
            <label htmlFor="password" className={styles.label}>
              password<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              the minimum password length is 8 characters.
            </InfoBubble>
          </div>
          <Password
            name="password"
            autoComplete="new-password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="enter password"
            error={!!errors?.password}
          />
          {errors?.password && <InputError error={errors.password} />}
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup} data-field="confirmPassword">
            <label htmlFor="confirmPassword" className={styles.label}>
              confirm password<span className={styles.asterisk}>*</span>
            </label>
          </div>
          <Password
            name="confirmPassword"
            autoComplete="new-password"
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
          all information can be updated later in the profile settings and
          account settings.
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
