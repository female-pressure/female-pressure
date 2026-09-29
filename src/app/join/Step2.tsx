"use client"

import classnames from "classnames"
import React, { useEffect, useState, useRef } from "react"
import Link from "next/link"
import { ZodError } from "zod"

import { deleteKey } from "@/lib/object"
import {
  joinFormSchema,
  type MemberApplication,
} from "@/lib/validation/schemas"
import { fromZodError } from "@/lib/validation"
import { normalizeWebLink } from "@/lib/validation/validators"
import { emailExistsCode } from "@/lib/validation/errorMessages"
import EmailExistsError from "./EmailExistsError"
import { useClickOutside } from "@/hooks/useClickOutside"
import { useScrollToField } from "@/hooks/useScrollToField"
import InputError, { fieldAria } from "@/components/form/InputError"
import SubmitButton from "@/components/form/SubmitButton"
import FlashMessage from "@/components/shared/FlashMessage"
import PublicEmail from "@/components/shared/PublicEmail"
import { EMAILS } from "@/lib/publicEmail"
import CharacterCounter from "@/components/form/CharacterCounter"
import InputFieldGroup from "@/components/form/InputFieldGroup"
import InfoBubble from "@/components/shared/InfoBubble"
import type { WorkFields } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"
import FilterTree from "@/components/search/FilterTree"
import Image from "next/image"
import clearSymbol from "../../../public/symbols/clearSymbol.svg"
import searchStyles from "@/components/search/search.module.scss"

import styles from "@/components/form/Form.module.scss"
import profileStyles from "@/app/member/profile-settings/ProfileSettingsForm.module.scss"

const aria = fieldAria("join")

interface Props {
  availableWorkFields: WorkFields
  maxCatalogLimits: MaxCatalogLimits
  onSubmit: (data: MemberApplication) => void
  pending: boolean
  // a text is shown under its field, an empty list only outlines it
  serverErrors?: { [key: string]: string | string[] }
}

export default function Step2({
  availableWorkFields,
  maxCatalogLimits,
  onSubmit,
  pending,
  serverErrors = {},
}: Props) {
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    artistName: "",
    website: "",
    workfields: [] as string[],
    joinMotive: "",
    genderQuestion: "",
    genderDetail: "",
    mailingList: false,
    gdprConsent: false,
  })
  const [errors, setErrors] = useState<{ [key: string]: string | string[] }>({})
  const [showFlash, setShowFlash] = useState(false)
  const [submitAttempt, setSubmitAttempt] = useState(0)
  const dismissedServerErrors = useRef<Set<string>>(new Set())
  const formRef = useRef<HTMLFormElement>(null)
  const { scrollToFirstField } = useScrollToField(formRef)
  const [selectedWorkFields, setSelectedWorkFields] = useState<string[]>([])
  const [workFieldsOpen, setWorkFieldsOpen] = useState(false)

  const workFieldsRef = useRef<HTMLDivElement>(null)

  useClickOutside(
    [workFieldsRef],
    [() => setWorkFieldsOpen(false)],
    [workFieldsOpen]
  )

  const handleWorkFieldSelect = (selected: string[]) => {
    // refuse the addition at the cap, matching the profile-settings selector
    const isAdding = selected.length > selectedWorkFields.length
    if (isAdding && selected.length > maxCatalogLimits.join_work_fields) {
      return
    }
    setSelectedWorkFields(selected)
    if (errors.workfields) {
      setErrors(deleteKey(errors, "workfields"))
    }
  }

  const maxLength = 500

  useEffect(() => {
    const undismissed = Object.fromEntries(
      Object.entries(serverErrors).filter(
        ([key]) => !dismissedServerErrors.current.has(key)
      )
    )
    if (Object.keys(undismissed).length > 0) {
      setErrors((prev) => ({ ...prev, ...undismissed }))
      setShowFlash(true)
      setSubmitAttempt((prev) => prev + 1)
      scrollToFirstField(Object.keys(undismissed))
    }
  }, [JSON.stringify(serverErrors)])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target
    if (
      (type === "checkbox" || type === "radio") &&
      e.target instanceof HTMLInputElement
    ) {
      setFormData({
        ...formData,
        [name]: type === "checkbox" ? e.target.checked : value,
      })
    } else {
      setFormData({ ...formData, [name]: value })
    }

    if (errors[name]) {
      setErrors((prev) => {
        const next = deleteKey(prev, name)
        // hide flash if no errors remain
        if (Object.keys(next).length === 0) {
          setShowFlash(false)
        }
        return next
      })
    }

    if (serverErrors[name]) {
      dismissedServerErrors.current.add(name)
      setErrors((prev) => {
        const next = deleteKey(prev, name)
        if (Object.keys(next).length === 0) {
          setShowFlash(false)
        }
        return next
      })
    }

    if (errors.general) {
      setErrors((prev) => deleteKey(prev, "general"))
    }
  }

  const validateForm = () => {
    try {
      joinFormSchema.parse({ ...formData, workfields: selectedWorkFields })
      setErrors({})
      return true
    } catch (error) {
      if (error instanceof ZodError) {
        const formError = fromZodError(error)

        // reduce error messages to one per field by taking the first
        const errors_ = Object.fromEntries(
          Object.entries(formError)
            .filter(
              ([, messages]) => Array.isArray(messages) && messages.length > 0
            )
            .map(([key, messages]) => [key, messages[0]])
        )

        setErrors(errors_)
        scrollToFirstField(Object.keys(errors_))
      }
      return false
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    dismissedServerErrors.current.clear() // ← reset before each submission

    if (!validateForm()) {
      setShowFlash(true)
      setSubmitAttempt((prev) => prev + 1)
      return
    }

    setShowFlash(false)
    onSubmit({ ...formData, workfields: selectedWorkFields })
  }

  return (
    <div className={styles.formWrapper}>
      <h1>join female:pressure</h1>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className={styles.formWrapper}
        noValidate
      >
        <InputFieldGroup
          id="email"
          name="email"
          type="email"
          autoComplete="off"
          label="email"
          placeholder="email"
          info="please enter the email you’d like to use for your account."
          value={formData.email}
          onChange={handleChange}
          error={
            errors.email === emailExistsCode ? (
              <EmailExistsError />
            ) : (
              errors.email
            )
          }
          required
        />
        <InputFieldGroup
          id="firstName"
          name="firstName"
          type="text"
          autoComplete="off"
          label="first name"
          placeholder="first name"
          info="please provide your first name. we need it for greetings and admin records."
          value={formData.firstName}
          onChange={handleChange}
          error={errors.firstName}
          required
        />
        <InputFieldGroup
          id="lastName"
          name="lastName"
          type="text"
          autoComplete="off"
          label="last name"
          placeholder="last name"
          info="please provide your last name. we need it for greetings and admin records."
          value={formData.lastName}
          onChange={handleChange}
          error={errors.lastName}
          required
        />
        <InputFieldGroup
          id="artist_name"
          name="artistName"
          type="text"
          autoComplete="off"
          label="artist name"
          placeholder="artist name"
          info="if you are an artist, please provide the name you use for your work."
          value={formData.artistName}
          onChange={handleChange}
          error={errors.artistName}
        />
        <InputFieldGroup
          id="website"
          name="website"
          type="text"
          autoComplete="off"
          label="link"
          info="please share your website or a social media profile. make sure it starts with http or https."
          placeholder="website"
          value={formData.website}
          onChange={handleChange}
          onBlur={(e) =>
            setFormData((prev) => ({
              ...prev,
              website: normalizeWebLink(e.target.value.trim()),
            }))
          }
          error={errors.website}
          required
        />

        <div
          className={styles.fieldGroup}
          data-field="workfields"
          ref={workFieldsRef}
        >
          <div className={styles.labelGroup}>
            <label className={styles.label}>
              main work fields<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              please select 1-{maxCatalogLimits.join_work_fields} main work
              fields. you can add more later when you create your account.
            </InfoBubble>
          </div>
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
                  ? `you have selected ${selectedWorkFields.length} of ${maxCatalogLimits.join_work_fields} work field${maxCatalogLimits.join_work_fields > 1 ? "s" : ""}`
                  : selectedWorkFields.length === 0
                    ? "please select at least one work field."
                    : `${selectedWorkFields.length} work field${selectedWorkFields.length > 1 ? "s" : ""} selected`}
              </span>
            }
            isOpen={workFieldsOpen}
            toggleOpen={() => setWorkFieldsOpen(!workFieldsOpen)}
            isParentSelectable={false}
            availableFilters={availableWorkFields}
            selectedParents={selectedWorkFields}
            selectedChildren={selectedWorkFields}
            setSelectedParents={handleWorkFieldSelect}
            setSelectedChildren={handleWorkFieldSelect}
            resultCount={selectedWorkFields.length}
            hasError={!!errors.workfields && !workFieldsOpen}
            errorId={aria.id("workfields")}
            presentation="sheet"
            mode="picker"
            selectedCount={selectedWorkFields.length}
            maxLimit={maxCatalogLimits.join_work_fields}
          />
          {selectedWorkFields.length > 0 && (
            <div className={profileStyles.tagContainer}>
              {selectedWorkFields.map((field) => (
                <div
                  key={field}
                  className={`${searchStyles.tag} ${searchStyles.workFieldTag}`}
                >
                  <span>{field}</span>
                  <Image
                    src={clearSymbol}
                    alt="clear symbol"
                    className={searchStyles.removeTagButton}
                    width={15}
                    height={15}
                    onClick={() =>
                      handleWorkFieldSelect(
                        selectedWorkFields.filter((f) => f !== field)
                      )
                    }
                  />
                </div>
              ))}
            </div>
          )}
          {errors.workfields && (
            <InputError id={aria.id("workfields")} error={errors.workfields} />
          )}
        </div>

        <div className={styles.fieldGroup} data-field="genderQuestion">
          <div className={styles.labelGroup}>
            <p>
              are you a woman, AFAB, transgender, transfeminine, transmasculine,
              intersex [+gender optional], genderqueer, gender nonconforming,
              a-gender or/and non-binary?
              <span className={styles.asterisk}>*</span> <sup>1</sup>
            </p>
          </div>
          <div className={styles.checkBoxWrapper}>
            <input
              {...aria.props("genderQuestion", errors?.genderQuestion)}
              type="radio"
              id="genderQuestionYes"
              name="genderQuestion"
              value="yes"
              checked={formData.genderQuestion === "yes"}
              onChange={handleChange}
              className={errors.genderQuestion ? styles.error : ""}
            />
            <label htmlFor="genderQuestionYes" className={styles.labelRight}>
              yes
            </label>
            <input
              {...aria.props("genderQuestion", errors?.genderQuestion)}
              type="radio"
              id="genderQuestionNo"
              name="genderQuestion"
              value="no"
              checked={formData.genderQuestion === "no"}
              onChange={handleChange}
              className={errors.genderQuestion ? styles.error : ""}
              style={{ marginLeft: "40px" }}
            />
            <label htmlFor="genderQuestionNo" className={styles.labelRight}>
              no
            </label>
          </div>
          {errors.genderQuestion && (
            <InputError
              id={aria.id("genderQuestion")}
              error={errors.genderQuestion}
            />
          )}
        </div>

        {formData.genderQuestion === "no" && (
          <div className={styles.fieldGroup} data-field="genderDetail">
            <div className={styles.labelGroup}>
              <label className={styles.label}>
                if no, please detail<span className={styles.asterisk}>*</span>
              </label>
            </div>
            <textarea
              {...aria.props("genderDetail", errors?.genderDetail)}
              id="genderDetail"
              name="genderDetail"
              value={formData.genderDetail}
              onChange={handleChange}
              maxLength={maxLength}
              style={{ height: "250px" }}
              placeholder="details about your response…"
              className={classnames(
                styles.textarea,
                errors.genderDetail && styles.inputError
              )}
            />
            <CharacterCounter
              currentLength={formData.genderDetail.length}
              maxLength={maxLength}
              error={!!errors.genderDetail}
            />
            {errors.genderDetail && (
              <InputError
                id={aria.id("genderDetail")}
                error={errors.genderDetail}
              />
            )}
          </div>
        )}

        <div className={styles.fieldGroup} data-field="joinMotive">
          <div className={styles.labelGroup}>
            <label className={styles.label}>
              why are you interested in joining this network?
            </label>
          </div>
          <textarea
            {...aria.props("joinMotive", errors?.joinMotive)}
            id="joinMotive"
            name="joinMotive"
            value={formData.joinMotive}
            onChange={handleChange}
            placeholder="your motivation [optional]…"
            maxLength={maxLength}
            style={{ height: "250px" }}
            className={classnames(
              styles.textarea,
              errors.joinMotive && styles.inputError
            )}
          />
          <CharacterCounter
            currentLength={formData.joinMotive.length}
            maxLength={maxLength}
            error={!!errors.joinMotive}
          />
          {errors.joinMotive && (
            <InputError id={aria.id("joinMotive")} error={errors.joinMotive} />
          )}
        </div>

        <div className={styles.fieldGroup}>
          <div className={styles.labelGroupWithInfo}>
            <div className={styles.checkBoxWrapper}>
              <input
                type="checkbox"
                id="mailingList"
                name="mailingList"
                checked={formData.mailingList}
                onChange={handleChange}
              />
              <label htmlFor="mailingList" className={styles.labelRight}>
                i would like to subscribe to the mailing list
              </label>
            </div>
            <InfoBubble>
              the mailing list is for members only and includes updates,
              discussions, opportunities, and announcements.
              <br /> <br />
              if your application is approved and you create your account, an
              admin will add you within a few days. you’ll receive a welcome
              email once subscribed, and you can unsubscribe anytime.
            </InfoBubble>
          </div>
        </div>

        <div className={styles.fieldGroup} data-field="gdprConsent">
          <div className={styles.checkBoxWrapper}>
            <input
              {...aria.props("gdprConsent", errors?.gdprConsent)}
              type="checkbox"
              id="gdprConsent"
              name="gdprConsent"
              checked={formData.gdprConsent}
              onChange={handleChange}
              className={errors.gdprConsent ? styles.error : ""}
            />
            <label htmlFor="gdprConsent" className={styles.labelRight}>
              i agree that female:pressure may process and store my personal
              data as described in the{" "}
              <Link
                href="/privacy"
                className="clickLink"
                target="_blank"
                rel="noopener noreferrer"
              >
                privacy notice
              </Link>
              <span className={styles.asterisk}>*</span>
            </label>
          </div>

          {errors.gdprConsent && (
            <InputError
              id={aria.id("gdprConsent")}
              error={errors.gdprConsent}
            />
          )}
        </div>
        <FlashMessage
          key={`flash-${submitAttempt}`}
          isVisible={showFlash && Object.keys(errors).length > 0}
          variant="error"
        >
          {errors.general ?? "there were some errors with your form"}
        </FlashMessage>
        <SubmitButton
          value={pending ? "submitting..." : "request to join"}
          disabled={pending}
        />
      </form>

      <div className={styles.footnote}>
        <sup>1</sup> the growing strength in diversity within the network is a
        constant catalyst for evolution in our language. if you feel that the
        terms used are insufficient, please support us and contact{" "}
        <PublicEmail className="clickLink" {...EMAILS.info} /> with suggestions
        on how we can change the wording for greater inclusivity.
      </div>
    </div>
  )
}
