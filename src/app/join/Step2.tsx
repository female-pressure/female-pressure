"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ZodError } from "zod"

import InputError from "@/components/form/InputError"
import SubmitButton from "@/components/form/SubmitButton"
import { joinFormSchema } from "@/lib/zod"
import { fromZodError } from "@/lib/validation"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import FlashMessage from "@/components/shared/FlashMessage"
import CharacterCounter from "@/components/form/CharacterCounter"
import InfoBubble from "@/components/shared/InfoBubble"

import styles from "@/components/form/Form.module.scss"

interface Step2Props {
  onSubmit: (data: { email: string }) => void
  isSubmitting?: boolean
  serverErrors?: { [key: string]: string }
}

const Step2: React.FC<Step2Props> = ({
  onSubmit,
  isSubmitting = false,
  serverErrors = {},
}) => {
  const [formData, setFormData] = useState({
    email: "",
    first_name: "",
    last_name: "",
    website: "",
    joinMotive: "",
    genderQuestion: "",
    genderDetail: "",
    mailingList: false,
    gdprAgreement: false,
  })

  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  // Combine client-side and server-side errors
  const allErrors = { ...errors, ...serverErrors }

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

    // Clear error for this field when user starts typing
    if (allErrors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }
  }

  const validateForm = () => {
    try {
      joinFormSchema.parse(formData)
      setErrors({})
      // Check if there are any server errors
      const hasServerErrors = Object.keys(serverErrors).length > 0
      return !hasServerErrors
    } catch (error) {
      if (error instanceof ZodError) {
        const formError = fromZodError(error)
        const newErrors: { [key: string]: string } = {}

        Object.entries(formError).forEach(([key, messages]) => {
          if (Array.isArray(messages) && messages.length > 0) {
            newErrors[key] = messages[0]
          }
        })

        setErrors(newErrors)
      }
      return false
    }
  }

  const maxLength = 500

  const [showFlash, setShowFlash] = useState(false)

  const [submitAttempt, setSubmitAttempt] = useState(0)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const isValid = validateForm()

    if (!isValid) {
      setShowFlash(true)
      setSubmitAttempt((prev) => prev + 1) // Force flash message re-render
      return
    }

    setShowFlash(false)
    onSubmit(formData)
  }

  return (
    <div className={styles.formWrapper}>
      <ScrollToTopOnMount />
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
            className={`${styles.input} ${allErrors.email ? styles.inputError : ""}`}
          />
          {allErrors.email && <InputError error={allErrors.email} />}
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
            className={`${styles.input} ${allErrors.first_name ? styles.inputError : ""}`}
          />
          {allErrors.first_name && <InputError error={allErrors.first_name} />}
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
            className={`${styles.input} ${allErrors.last_name ? styles.inputError : ""}`}
          />
          {allErrors.last_name && <InputError error={allErrors.last_name} />}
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
            className={`${styles.input} ${allErrors.website ? styles.inputError : ""}`}
          />
          {allErrors.website && <InputError error={allErrors.website} />}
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
              className={allErrors.genderQuestion ? styles.error : ""}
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
              className={allErrors.genderQuestion ? styles.error : ""}
              style={{ marginLeft: "40px" }}
            />
            <label htmlFor="genderQuestionNo" className={styles.labelRight}>
              no
            </label>
          </div>
          {allErrors.genderQuestion && (
            <InputError error={allErrors.genderQuestion} />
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
              className={`${styles.textarea} ${allErrors.genderDetail ? styles.inputError : ""}`}
            />
            <CharacterCounter
              currentLength={formData.genderDetail.length}
              maxLength={maxLength}
              error={allErrors.genderDetail}
            />
            {allErrors.genderDetail && (
              <InputError error={allErrors.genderDetail} />
            )}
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
            className={`${styles.textarea} ${allErrors.joinMotive ? styles.inputError : ""}`}
          />
          <CharacterCounter
            currentLength={formData.joinMotive.length}
            maxLength={maxLength}
            error={allErrors.joinMotive}
          />
          {allErrors.joinMotive && <InputError error={allErrors.joinMotive} />}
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
              id="gdprAgreement"
              name="gdprAgreement"
              checked={formData.gdprAgreement}
              onChange={handleChange}
              className={allErrors.gdprAgreement ? styles.error : ""}
            />
            <label htmlFor="gdprAgreement" className={styles.labelRight}>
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

          {allErrors.gdprAgreement && (
            <InputError error={allErrors.gdprAgreement} />
          )}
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
          value={isSubmitting ? "submitting..." : "request to join"}
          disabled={isSubmitting}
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

export default Step2
