"use client"

import classnames from "classnames"
import React, { useEffect, useState } from "react"
import Link from "next/link"
import { ZodError, z } from "zod"

import { deleteKey } from "@/lib/object"
import { joinFormSchema } from "@/lib/validation/schemas"
import { fromZodError } from "@/lib/validation"
import InputError from "@/components/form/InputError"
import SubmitButton from "@/components/form/SubmitButton"
import FlashMessage from "@/components/shared/FlashMessage"
import CharacterCounter from "@/components/form/CharacterCounter"
import InfoBubble from "@/components/shared/InfoBubble"

import styles from "@/components/form/Form.module.scss"

type MemberApplication = z.infer<typeof joinFormSchema>

interface Props {
  onSubmit: (data: MemberApplication) => void
  pending: boolean
  serverErrors?: { [key: string]: string }
}

export default function Step2({ onSubmit, pending, serverErrors = {} }: Props) {
  const [formData, setFormData] = useState({
    email: "",
    first_name: "",
    last_name: "",
    website: "",
    joinMotive: "",
    genderQuestion: "",
    genderDetail: "",
    mailingList: false,
    gdprConsent: false,
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [showFlash, setShowFlash] = useState(false)
  const [submitAttempt, setSubmitAttempt] = useState(0)

  const maxLength = 500

  useEffect(() => {
    setErrors({ ...errors, ...serverErrors })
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
      setFormData({
        ...formData,
        [name]: value,
      })
    }

    // clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(deleteKey(errors, name))
    }

    // clear form errors
    if (errors.general) {
      setErrors(deleteKey(errors, "general"))
    }
  }

  const validateForm = () => {
    try {
      joinFormSchema.parse(formData)
      const hasErrors = Object.keys(errors).length > 0
      return !hasErrors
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
      }
      return false
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      setShowFlash(true)
      setSubmitAttempt((prev) => prev + 1)
      return
    }

    setShowFlash(false)
    onSubmit(formData)
  }

  return (
    <div className={styles.formWrapper}>
      <h1>join female:pressure</h1>
      <form onSubmit={handleSubmit} className={styles.formWrapper} noValidate>
        <div className={styles.fieldGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="email" className={styles.label}>
              email<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              please enter the email you’d like to use for your account.
            </InfoBubble>
          </div>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="email"
            className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
          />
          {errors.email && <InputError error={errors.email} />}
        </div>

        <div className={styles.fieldGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="firstName" className={styles.label}>
              first name<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              please provide your first name. we need it for greetings and admin
              records.
            </InfoBubble>
          </div>
          <input
            type="text"
            id="first_name"
            name="first_name"
            value={formData.first_name}
            onChange={handleChange}
            placeholder="first name"
            className={classnames(
              styles.input,
              errors.first_name && styles.inputError
            )}
          />
          {errors.first_name && <InputError error={errors.first_name} />}
        </div>

        <div className={styles.fieldGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="last_name" className={styles.label}>
              last name<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              please provide your last name. it’s used internally by admins
              only.
            </InfoBubble>
          </div>
          <input
            type="text"
            id="last_name"
            name="last_name"
            value={formData.last_name}
            onChange={handleChange}
            placeholder="last name"
            className={classnames(
              styles.input,
              errors.last_name && styles.inputError
            )}
          />
          {errors.last_name && <InputError error={errors.last_name} />}
        </div>

        <div className={styles.fieldGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="website" className={styles.label}>
              link<span className={styles.asterisk}>*</span>
            </label>
            <InfoBubble>
              please share your website or a social media profile. make sure it
              starts with http or https.
            </InfoBubble>
          </div>
          <input
            type="url"
            id="website"
            name="website"
            value={formData.website}
            onChange={handleChange}
            placeholder="http://example.com"
            className={classnames(
              styles.input,
              errors.website && styles.inputError
            )}
          />
          {errors.website && <InputError error={errors.website} />}
        </div>

        <div className={styles.fieldGroup}>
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
            <InputError error={errors.genderQuestion} />
          )}
        </div>

        {formData.genderQuestion === "no" && (
          <div className={styles.fieldGroup}>
            <div className={styles.labelGroup}>
              <label className={styles.label}>
                if no, please detail<span className={styles.asterisk}>*</span>
              </label>
            </div>
            <textarea
              id="genderDetail"
              name="genderDetail"
              value={formData.genderDetail}
              onChange={handleChange}
              maxLength={maxLength}
              style={{ height: "250px" }}
              placeholder="details about your response..."
              className={classnames(
                styles.textarea,
                errors.genderDetail && styles.inputError
              )}
            />
            <CharacterCounter
              currentLength={formData.genderDetail.length}
              maxLength={maxLength}
              error={errors.genderDetail}
            />
            {errors.genderDetail && <InputError error={errors.genderDetail} />}
          </div>
        )}

        <div className={styles.fieldGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.label}>
              why do you want to join of this network?
            </label>
          </div>
          <textarea
            id="joinMotive"
            name="joinMotive"
            value={formData.joinMotive}
            onChange={handleChange}
            placeholder="your motivation [optional]..."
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
            error={errors.joinMotive}
          />
          {errors.joinMotive && <InputError error={errors.joinMotive} />}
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

        <div className={styles.fieldGroup}>
          <div className={styles.checkBoxWrapper}>
            <input
              type="checkbox"
              id="gdprConsent"
              name="gdprConsent"
              checked={formData.gdprConsent}
              onChange={handleChange}
              className={errors.gdprConsent ? styles.error : ""}
            />
            <label htmlFor="gdprConsent" className={styles.labelRight}>
              i agree that my personal data is processed and stored as laid out
              in the{" "}
              <Link
                href="/gdpr"
                className="clickLink"
                target="_blank"
                rel="noopener noreferrer"
              >
                GDPR privacy notice
              </Link>
              <span className={styles.asterisk}>*</span>
            </label>
          </div>

          {errors.gdprConsent && <InputError error={errors.gdprConsent} />}
        </div>
        <FlashMessage
          key={`flash-${submitAttempt}`}
          isVisible={
            showFlash &&
            (Object.keys(errors).length > 0 ||
              Object.keys(serverErrors).length > 0)
          }
          variant="error"
        >
          there were some errors with your form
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
        <Link className="clickLink" href="mailto:info@femalepressure.net">
          info@femalepressure.net
        </Link>{" "}
        with suggestions on how we can change the wording for greater
        inclusivity.
      </div>
    </div>
  )
}
