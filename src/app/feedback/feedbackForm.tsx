"use client"

import type FormError from "@/interfaces/FormError"

import React, { useState } from "react"
import { deleteKey } from "@/lib/object"
import { fromZodError } from "@/lib/validation"
import { tooManyAttemptsError } from "@/lib/validation/errorMessages"
import styles from "@/components/form/Form.module.scss"
import SubmitButton from "@/components/form/SubmitButton"
import {
  feedbackFormSchema,
  feedbackMessageMaxLength,
  type FeedbackData,
} from "@/lib/validation/schemas"
import { ZodError } from "zod"
import CharacterCounter from "@/components/form/CharacterCounter"
import InputError, { fieldAria } from "@/components/form/InputError"

const aria = fieldAria("feedback")

type FeedbackField = keyof typeof feedbackFormSchema.shape

const isFeedbackField = (value: string): value is FeedbackField =>
  value in feedbackFormSchema.shape

const FeedbackForm = () => {
  const [formData, setFormData] = useState<FeedbackData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  // honeypot: hidden from people, filled in by bots
  const [website, setWebsite] = useState("")

  const [errors, setErrors] = useState<FormError>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error" | "limited"
  >("idle")

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name: fieldName, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [fieldName]: value,
    }))

    if (isFeedbackField(fieldName)) {
      setErrors((prev) => (prev[fieldName] ? deleteKey(prev, fieldName) : prev))
    }
  }

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name: fieldName, value } = e.target
    if (!isFeedbackField(fieldName)) {
      return
    }

    const result = feedbackFormSchema.shape[fieldName].safeParse(value)
    if (!result.success) {
      const message = result.error.issues[0]?.message
      setErrors((prev) => ({ ...prev, [fieldName]: [message] }))
      return
    }

    setErrors((prev) => (prev[fieldName] ? deleteKey(prev, fieldName) : prev))
  }

  const validateFormSubmit = (): boolean => {
    try {
      feedbackFormSchema.parse(formData)
      setErrors({})
      return true
    } catch (error) {
      if (error instanceof ZodError) {
        const fieldErrors = fromZodError(error)
        setErrors(fieldErrors)
      }
      return false
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (isSubmitting) {
      return
    }

    if (!validateFormSubmit()) {
      return
    }

    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData, website }),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        })
        setWebsite("")
      } else if (response.status === 429) {
        setSubmitStatus("limited")
      } else {
        const errorData = await response.json()
        setSubmitStatus("error")
        if (errorData.errors) {
          setErrors(errorData.errors)
        }
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("error submitting feedback:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className={styles.formWrapper}>
      {submitStatus === "success" && (
        <span>
          <h1>thank you</h1>
          <p>your feedback has been sent, thanks for taking the time!</p>
        </span>
      )}
      {submitStatus === "error" && (
        <span>
          <div className={styles.errorMessage}>
            <h1>feedback</h1>
            <p>there was an error sending your feedback. please try again.</p>
          </div>
        </span>
      )}
      {submitStatus === "limited" && (
        <span>
          <div className={styles.errorMessage}>
            <h1>feedback</h1>
            <p>{tooManyAttemptsError}</p>
          </div>
        </span>
      )}
      {submitStatus === "idle" && (
        <span>
          <h1>feedback</h1>
          <form onSubmit={handleSubmit} className={styles.inputForm} noValidate>
            <p>
              if you have any questions or feedback, we`d love to hear from you!
            </p>

            <div className={styles.labelGroup}>
              <label htmlFor="name" className={styles.label}>
                name<span className={styles.asterisk}>*</span>
              </label>
            </div>
            <input
              {...aria.props("name", errors?.name)}
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="your name"
              className={`${styles.input} ${
                errors.name ? styles.inputError : ""
              }`}
              required
            />
            {errors.name && (
              <InputError id={aria.id("name")} error={errors.name} />
            )}

            <div className={styles.fieldGroup}>
              <div className={styles.labelGroup}>
                <label htmlFor="email" className={styles.label}>
                  email<span className={styles.asterisk}>*</span>
                </label>
              </div>
              <input
                {...aria.props("email", errors?.email)}
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="your email"
                className={`${styles.input} ${
                  errors.email ? styles.inputError : ""
                }`}
                required
              />
              {errors.email && (
                <InputError id={aria.id("email")} error={errors.email} />
              )}
            </div>

            <div className={styles.fieldGroup}>
              <div className={styles.labelGroup}>
                <label htmlFor="subject" className={styles.label}>
                  subject<span className={styles.asterisk}>*</span>
                </label>
              </div>
              <input
                {...aria.props("subject", errors?.subject)}
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="message subject"
                className={`${styles.input} ${
                  errors.subject ? styles.inputError : ""
                }`}
                required
              />
              {errors.subject && (
                <InputError id={aria.id("subject")} error={errors.subject} />
              )}
            </div>

            <div className={styles.fieldGroup}>
              <div className={styles.labelGroup}>
                <label htmlFor="message" className={styles.label}>
                  message<span className={styles.asterisk}>*</span>
                </label>
              </div>
              <textarea
                {...aria.props("message", errors?.message)}
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
                maxLength={feedbackMessageMaxLength}
                placeholder="write us here…"
                style={{ height: "300px" }}
                className={`${styles.textarea} ${
                  errors.message ? styles.inputError : ""
                }`}
                required
              />
              {!errors.message && (
                <CharacterCounter
                  currentLength={formData.message.length}
                  maxLength={feedbackMessageMaxLength}
                  error={errors.message}
                />
              )}
              {errors.message && (
                <InputError id={aria.id("message")} error={errors.message} />
              )}
            </div>

            <div
              aria-hidden="true"
              style={{ position: "absolute", left: "-10000px" }}
            >
              <label htmlFor="website">website</label>
              <input
                type="text"
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <SubmitButton
              value={isSubmitting ? "sending..." : "send"}
              className={styles.submitButton}
              disabled={isSubmitting}
            />
          </form>
        </span>
      )}
    </div>
  )
}

export default FeedbackForm
