"use client"

import type DiscloseLevel from "@/interfaces/DiscloseLevel"
import type { Disclosure } from "@/interfaces/Member"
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

import { createAccountSchema, nameMaxLength } from "@/lib/validation/schemas"
import { welcomeCookieValue } from "@/lib/welcomeCookie"
import { createAccountLinkLostError } from "@/lib/validation/errorMessages"
import { passwordValidator } from "@/lib/validation/validators"
import { deleteKey } from "@/lib/object"

import { useClickOutside } from "@/hooks/useClickOutside"
import { useScrollToField } from "@/hooks/useScrollToField"
import { createAccountAction, type CreateAccountResult } from "./actions"
import { slugPreviewForToken } from "@/lib/actions/slugPreview"

import InfoBubble from "@/components/shared/InfoBubble"
import InputError, { fieldAria } from "@/components/form/InputError"
import LocationsField from "@/components/form/LocationsField"
import WorkFieldsAndGenresField from "@/components/form/WorkfieldsAndGenresField"
import PrivacySelector from "@/app/member/profile-settings/PrivacySelector"
import SubmitButton from "@/components/form/SubmitButton"
import FlashMessage from "@/components/shared/FlashMessage"
import AlreadyCreatedLogin from "@/components/member/AlreadyCreatedLogin"
import FlowResult from "@/components/member/FlowResult"
import Password from "@/components/member/Password"

import styles from "@/components/form/Form.module.scss"

const aria = fieldAria("account")

interface CreateAccountProps {
  initialWorkFields: string[]
  availableGenres: Genres
  availableWorkFields: WorkFields
  maxCatalogLimits: MaxCatalogLimits
  slugChangeInterval: string
  token: string
  email: string
  firstName: string
  lastName: string
  displayName: string
  disclose: Omit<Disclosure, "phone" | "pronouns" | "blurb">
}

interface CreateAccountFormData {
  token: string
  firstName: string
  lastName: string
  nickname: string
  displayName: string
  password: string
  confirmPassword: string
  locations: Array<{ geoId: string; name: string }>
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
  email,
  firstName,
  lastName,
  displayName,
}) => {
  const router = useRouter()

  const [formData, setFormData] = useState<CreateAccountFormData>({
    token,
    firstName,
    lastName,
    displayName,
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
  const [linkLost, setLinkLost] = useState(false)

  const [previewSlug, setPreviewSlug] = useState<string | null>(null)
  const [slugNotice, setSlugNotice] = useState<string | null>(null)

  // empty nickname and genres go as null, so no records are created for them
  const getFormDataForSubmission = () => ({
    ...formData,
    nickname: formData.nickname || null,
    token,
  })

  // binds a function, not formData, so the submit reads the latest data
  const createAccountWithData = async (prevState: CreateAccountResult) => {
    const data = getFormDataForSubmission()
    return await createAccountAction(prevState, data)
  }
  const [state, formAction, pending] = useActionState(createAccountWithData, {
    success: false,
    errors: {},
  } satisfies CreateAccountResult)
  const refusedRow = "refusedRow" in state ? state.refusedRow : undefined
  const locationRef = useRef<HTMLDivElement>(null)
  const workFieldsRef = useRef<HTMLDivElement>(null)
  const genresRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const { scrollToFirstField } = useScrollToField(formRef)

  useEffect(() => {
    if (state.success) {
      const greetingName = formData.nickname || formData.firstName
      setErrors({})
      Cookies.set("welcome", welcomeCookieValue(token, greetingName))
      router.push(`/create-account?token=${token}`)
    } else if (state.linkLost) {
      setLinkLost(true)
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
    if (name === "displayName") {
      setPreviewSlug(null)
      setSlugNotice(null)
    }
  }

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target

    if (name === "firstName") {
      const result = createAccountSchema.shape.firstName.safeParse(value)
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
    } else if (name === "lastName") {
      const result = createAccountSchema.shape.lastName.safeParse(value)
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
    } else if (name === "displayName") {
      const result = createAccountSchema.shape.displayName.safeParse(value)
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
    const value = formData.displayName.trim()
    if (!value) {
      return
    }

    const result = createAccountSchema.shape.displayName.safeParse(value)
    if (!result.success) {
      setErrors({
        ...errors,
        displayName: [result.error.issues[0]?.message || "invalid value"],
      })
      return
    }

    startTransition(async () => {
      const result = await slugPreviewForToken(token, value)
      if (result.linkLost) {
        setLinkLost(true)
        return
      }
      if (result.error || result.displayNameError) {
        setErrors({
          ...errors,
          ...(result.error && { general: [result.error] }),
          ...(result.displayNameError && {
            displayName: [result.displayNameError],
          }),
        })
        setPreviewSlug(null)
        setSlugNotice(null)
        return
      }
      setPreviewSlug(result.slug)
      setSlugNotice(result.notice)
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

  const setLocations = (locations: Array<{ geoId: string; name: string }>) => {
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

  if (linkLost) {
    return (
      <FlowResult status="error" title="link invalid">
        {createAccountLinkLostError}
        <AlreadyCreatedLogin />
      </FlowResult>
    )
  }

  return (
    <div className={styles.formWrapper}>
      <h1>create account</h1>
      <form
        ref={formRef}
        action={formAction}
        className={styles.formWrapper}
        autoComplete="off"
      >
        {/* dummy field to prevent browser autofill */}
        <input
          type="password"
          name="fakePassword"
          autoComplete="new-password"
          style={{ display: "none" }}
        />

        <div className={styles.formGroup}>
          <div className={styles.labelGroup} data-field="displayName">
            <label htmlFor="displayName" className={styles.label}>
              display / artist name<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              this is your primary listing name and the basis for your profile
              link. you can only change it every {slugChangeInterval}.
            </InfoBubble>
          </div>
          <input
            {...aria.props("displayName", errors?.displayName)}
            type="text"
            id="displayName"
            autoComplete="off"
            name="displayName"
            value={formData.displayName}
            onChange={handleChange}
            onBlur={handleBlur}
            onKeyDown={handleDisplayNameKeyEvent}
            className={classnames(
              styles.input,
              errors.displayName && styles.inputError
            )}
            placeholder="display / artist name"
          />
          {errors?.displayName && (
            <InputError
              id={aria.id("displayName")}
              error={errors.displayName}
            />
          )}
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
          <div className={styles.labelGroup} data-field="firstName">
            <label htmlFor="firstName" className={styles.label}>
              first name<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              you can choose whether you want to disclose your first name to
              other members [default setting], only to the admins [private], or
              whether to show it on your public profile [public]. the maximum
              length of a name is {nameMaxLength} characters.
            </InfoBubble>
          </div>
          <input
            {...aria.props("firstName", errors?.firstName)}
            type="text"
            id="firstName"
            autoComplete="off"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            onBlur={handleBlur}
            className={classnames(
              styles.input,
              errors.firstName && styles.inputError
            )}
            placeholder="first name"
          />
          {errors?.firstName && (
            <InputError id={aria.id("firstName")} error={errors.firstName} />
          )}
          <PrivacySelector
            value={formData.disclose.firstName}
            onChange={(value) => handleDiscloseChange("firstName", value)}
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup} data-field="lastName">
            <label htmlFor="lastName" className={styles.label}>
              last name<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              you can choose whether you want to disclose your last name to
              other members, only to the admins [private, default setting], or
              whether to show it on your public profile [public]. the maximum
              length of a name is {nameMaxLength} characters.
            </InfoBubble>
          </div>
          <input
            {...aria.props("lastName", errors?.lastName)}
            type="text"
            id="lastName"
            autoComplete="off"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            onBlur={handleBlur}
            className={classnames(
              styles.input,
              errors.lastName && styles.inputError
            )}
            placeholder="last name"
          />
          {errors?.lastName && (
            <InputError id={aria.id("lastName")} error={errors.lastName} />
          )}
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
              length of a name is {nameMaxLength} characters.
            </InfoBubble>
          </div>
          <input
            {...aria.props("nickname", errors?.nickname)}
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
          {errors?.nickname && (
            <InputError id={aria.id("nickname")} error={errors.nickname} />
          )}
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
            id="password"
            name="password"
            autoComplete="new-password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="enter password"
            error={!!errors?.password}
            errorId={aria.id("password")}
          />
          {errors?.password && (
            <InputError id={aria.id("password")} error={errors.password} />
          )}
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup} data-field="confirmPassword">
            <label htmlFor="confirmPassword" className={styles.label}>
              confirm password<span className={styles.asterisk}>*</span>
            </label>
          </div>
          <Password
            id="confirmPassword"
            name="confirmPassword"
            autoComplete="new-password"
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="confirm password"
            error={!!errors?.confirmPassword}
            errorId={aria.id("confirmPassword")}
          />
          {errors?.confirmPassword && (
            <InputError
              id={aria.id("confirmPassword")}
              error={errors.confirmPassword}
            />
          )}
        </div>

        <div>
          only the basics are needed here. once your account has been created,
          you can add a lot more in your profile settings.
        </div>

        <FlashMessage
          isVisible={!!(errors?.form || errors?.general)}
          variant="error"
          callback={() => {
            setErrors((prev) => deleteKey(prev, "form"))
            setErrors((prev) => deleteKey(prev, "general"))
          }}
        >
          {(errors?.form ?? errors?.general ?? []).join(", ")}
        </FlashMessage>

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
