"use client"

import type { WorkFields, Genres } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"
import type FormError from "@/interfaces/FormError"

import React, { useState, useRef, useEffect, useActionState } from "react"
import classnames from "classnames"

import { deleteKey } from "@/lib/object"
import { normalizeWebLink } from "@/lib/validation/validators"
import { useScrollToField } from "@/hooks/useScrollToField"
import { submitInviteAccount, type InviteAccountResult } from "./actions"

import InputError, { fieldAria } from "@/components/form/InputError"
import LocationsField from "@/components/form/LocationsField"
import WorkFieldsAndGenresField from "@/components/form/WorkfieldsAndGenresField"
import Password from "@/components/member/Password"
import GdprCheckbox from "@/components/member/GdprCheckbox"
import SubmitButton from "@/components/form/SubmitButton"
import FlashMessage from "@/components/shared/FlashMessage"
import FlowNode from "@/components/member/FlowNode"
import LoginForm from "@/components/member/LoginForm"

import styles from "@/components/form/Form.module.scss"

const aria = fieldAria("invite")

interface Props {
  token: string
  greetingName: string
  email: string
  firstName: string
  lastName: string
  availableWorkFields: WorkFields
  availableGenres: Genres
  maxCatalogLimits: MaxCatalogLimits
  linkValidity: string
}

interface FormState {
  displayName: string
  firstName: string
  lastName: string
  nickname: string
  locations: Array<{ geoId: string; name: string }>
  workfields: string[]
  website: string
  password: string
  confirmPassword: string
  gdprConsent: boolean
}

const InviteCreateAccountForm = ({
  token,
  greetingName,
  email,
  firstName,
  lastName,
  availableWorkFields,
  availableGenres,
  maxCatalogLimits,
  linkValidity,
}: Props) => {
  const [formData, setFormData] = useState<FormState>({
    displayName: "",
    firstName: firstName,
    lastName: lastName,
    nickname: "",
    locations: [],
    workfields: [],
    website: "",
    password: "",
    confirmPassword: "",
    gdprConsent: false,
  })
  const [errors, setErrors] = useState<FormError>({})

  const [locationsOpen, setLocationsOpen] = useState(false)
  const [workFieldsOpen, setWorkFieldsOpen] = useState(false)
  const locationRef = useRef<HTMLDivElement>(null)
  const workFieldsRef = useRef<HTMLDivElement>(null)
  const genresRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const { scrollToFirstField } = useScrollToField(formRef)

  const submitWithData = async (prevState: InviteAccountResult) =>
    submitInviteAccount(prevState, {
      ...formData,
      nickname: formData.nickname || null,
      token,
    })

  const [state, formAction, pending] = useActionState(submitWithData, {
    success: false,
    errors: {},
  } satisfies InviteAccountResult)
  const refusedRow = "refusedRow" in state ? state.refusedRow : undefined

  useEffect(() => {
    if (!state.success && Object.keys(state.errors).length > 0) {
      setErrors(state.errors)
      scrollToFirstField(Object.keys(state.errors))
    }
  }, [state])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setFormData((data) => ({ ...data, [name]: value }))
    setErrors((prev) => deleteKey(prev, name))
  }

  const setLocations = (locations: Array<{ geoId: string; name: string }>) => {
    setFormData((data) => ({ ...data, locations }))
    setErrors((prev) => deleteKey(prev, "locations"))
  }

  const removeLocation = (index: number) => {
    setFormData((data) => ({
      ...data,
      locations: data.locations.filter((_, i) => i !== index),
    }))
  }

  const handleWorkFieldSelect = (selected: string[]) => {
    if (selected.length <= maxCatalogLimits.work_fields) {
      setFormData((data) => ({ ...data, workfields: selected }))
      setErrors((prev) => deleteKey(prev, "workfields"))
    }
  }

  if (state.success) {
    return (
      <FlowNode className={styles.formWrapper}>
        <h1>account created</h1>
        <p>welcome, {greetingName}! your admin account is ready.</p>
        <LoginForm redirectTo="/" acceptsUsername={false} disableAutofill />
      </FlowNode>
    )
  }

  return (
    <>
      <h1>create your account</h1>
      <form
        ref={formRef}
        action={formAction}
        className={styles.formWrapper}
        noValidate
        autoComplete="off"
      >
        {/* Hidden dummy field to prevent browser autofill */}
        <input
          type="password"
          name="fakePassword"
          autoComplete="new-password"
          style={{ display: "none" }}
        />

        <div className={styles.formGroup} data-field="displayName">
          <label htmlFor="displayName" className={styles.label}>
            display name<span className={styles.asterisk}>*</span>
          </label>
          <input
            {...aria.props("displayName", errors?.displayName)}
            type="text"
            id="displayName"
            autoComplete="off"
            name="displayName"
            value={formData.displayName}
            onChange={handleChange}
            placeholder="display name"
            className={classnames(
              styles.input,
              errors?.displayName && styles.inputError
            )}
          />
          {errors?.displayName && (
            <InputError
              id={aria.id("displayName")}
              error={errors.displayName}
            />
          )}
        </div>

        <div className={styles.formGroup} data-field="firstName">
          <label htmlFor="firstName" className={styles.label}>
            first name<span className={styles.asterisk}>*</span>
          </label>
          <input
            {...aria.props("firstName", errors?.firstName)}
            type="text"
            id="firstName"
            autoComplete="off"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="first name"
            className={classnames(
              styles.input,
              errors?.firstName && styles.inputError
            )}
          />
          {errors?.firstName && (
            <InputError id={aria.id("firstName")} error={errors.firstName} />
          )}
        </div>

        <div className={styles.formGroup} data-field="lastName">
          <label htmlFor="lastName" className={styles.label}>
            last name<span className={styles.asterisk}>*</span>
          </label>
          <input
            {...aria.props("lastName", errors?.lastName)}
            type="text"
            id="lastName"
            autoComplete="off"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="last name"
            className={classnames(
              styles.input,
              errors?.lastName && styles.inputError
            )}
          />
          {errors?.lastName && (
            <InputError id={aria.id("lastName")} error={errors.lastName} />
          )}
        </div>

        <div className={styles.formGroup} data-field="nickname">
          <label htmlFor="nickname" className={styles.label}>
            nickname
          </label>
          <input
            type="text"
            id="nickname"
            autoComplete="off"
            name="nickname"
            value={formData.nickname}
            onChange={handleChange}
            placeholder="nickname"
            className={styles.input}
          />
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
          onType={() => setErrors((prev) => deleteKey(prev, "locations"))}
          refusedRow={refusedRow?.locations}
        />

        <WorkFieldsAndGenresField
          availableWorkFields={availableWorkFields}
          availableGenres={availableGenres}
          selectedWorkFields={formData.workfields}
          selectedGenres={[]}
          handleWorkFieldSelect={handleWorkFieldSelect}
          handleGenreSelect={() => {}}
          workFieldsOpen={workFieldsOpen}
          setWorkFieldsOpen={setWorkFieldsOpen}
          genresOpen={false}
          setGenresOpen={() => {}}
          workFieldsRef={workFieldsRef}
          genresRef={genresRef}
          maxCatalogLimits={maxCatalogLimits}
          errors={errors}
          showGenres={false}
          refusedRow={refusedRow}
        />

        <div className={styles.formGroup} data-field="website">
          <label htmlFor="website" className={styles.label}>
            web link
          </label>
          <input
            {...aria.props("website", errors?.website)}
            type="url"
            id="website"
            autoComplete="off"
            name="website"
            value={formData.website}
            onChange={handleChange}
            onBlur={(e) =>
              setFormData((data) => ({
                ...data,
                website: normalizeWebLink(e.target.value.trim()),
              }))
            }
            placeholder="website"
            className={classnames(
              styles.input,
              errors?.website && styles.inputError
            )}
          />
          {errors?.website && (
            <InputError id={aria.id("website")} error={errors.website} />
          )}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>email</label>
          <div>{email}</div>
        </div>

        <div className={styles.formGroup} data-field="password">
          <label htmlFor="password" className={styles.label}>
            password<span className={styles.asterisk}>*</span>
          </label>
          <Password
            id="password"
            value={formData.password}
            onChange={handleChange}
            error={!!errors?.password}
            errorId={aria.id("password")}
            placeholder="enter password"
            name="password"
            autoComplete="new-password"
          />
          {errors?.password && (
            <InputError id={aria.id("password")} error={errors.password} />
          )}
        </div>

        <div className={styles.formGroup} data-field="confirmPassword">
          <label htmlFor="confirmPassword" className={styles.label}>
            confirm password<span className={styles.asterisk}>*</span>
          </label>
          <Password
            id="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={!!errors?.confirmPassword}
            errorId={aria.id("confirmPassword")}
            placeholder="confirm password"
            name="confirmPassword"
            autoComplete="new-password"
          />
          {errors?.confirmPassword && (
            <InputError
              id={aria.id("confirmPassword")}
              error={errors.confirmPassword}
            />
          )}
        </div>

        <div
          className={styles.formGroup}
          data-field="gdprConsent"
          style={{ marginBottom: 0 }}
        >
          <GdprCheckbox
            checked={formData.gdprConsent}
            errorMessage={errors?.gdprConsent}
            errorId={aria.id("gdprConsent")}
            onChange={(checked) => {
              setFormData((data) => ({ ...data, gdprConsent: checked }))
              setErrors((prev) => deleteKey(prev, "gdprConsent"))
            }}
          />
          {errors?.gdprConsent && (
            <InputError
              id={aria.id("gdprConsent")}
              error={errors.gdprConsent}
            />
          )}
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

        <SubmitButton value="create account" disabled={pending} />
        <p className={styles.footnote}>
          the link stays valid for another {linkValidity}.
        </p>
      </form>
    </>
  )
}

export default InviteCreateAccountForm
