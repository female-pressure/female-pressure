"use client"

import React, { useState } from "react"
import styles from "@/components/form/Form.module.scss"
import SubmitButton from "@/components/form/SubmitButton"
import { feedbackFormSchema } from "@/lib/validation/schemas"
import { ZodError } from "zod"
import { fromZodError } from "@/lib/validation"
import CharacterCounter from "@/components/form/CharacterCounter"
import InputError from "@/components/form/InputError"

type FeedbackField = keyof typeof feedbackFormSchema.shape

const isFeedbackField = (value: string): value is FeedbackField =>
  value in feedbackFormSchema.shape

interface FeedbackFormData {
  name: string
  email: string
  subject: string
  message: string
}

const FeedbackForm = () => {
  const [formData, setFormData] = useState<FeedbackFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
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
      setErrors((prev) => {
        if (!prev[fieldName]) {
          return prev
        }
        const newErrors = { ...prev }
        delete newErrors[fieldName]
        return newErrors
      })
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
      setErrors((prev) => ({
        ...prev,
        [fieldName]: message ?? "",
      }))
      return
    }

    setErrors((prev) => {
      if (!prev[fieldName]) {
        return prev
      }
      const newErrors = { ...prev }
      delete newErrors[fieldName]
      return newErrors
    })
  }

  const validateFormSubmit = (): boolean => {
    try {
      feedbackFormSchema.parse(formData)
      setErrors({})
      return true
    } catch (error) {
      if (error instanceof ZodError) {
        const fieldErrors = fromZodError(error)
        const singleErrors: { [key: string]: string } = {}
        for (const key in fieldErrors) {
          if (fieldErrors[key]?.length > 0) {
            singleErrors[key] = fieldErrors[key][0]
          }
        }
        setErrors(singleErrors)
      }
      return false
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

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
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        })
      } else {
        const errorData = await response.json()
        setSubmitStatus("error")
        if (errorData.errors) {
          setErrors(errorData.errors)
        }
      }
    } catch (error) {
      // Log error for debugging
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
      {submitStatus === "idle" && (
        <span>
          <h1>feedback</h1>
          <form onSubmit={handleSubmit} className={styles.inputForm} noValidate>
            <p>
              if you have any questions or feedback, we`d love to hear from you!
            </p>

            {/* Name field */}
            <div className={styles.labelGroup}>
              <label htmlFor="name" className={styles.label}>
                name<span className={styles.asterisk}>*</span>
              </label>
            </div>
            <input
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
            {errors.name && <InputError error={errors.name} />}

            {/* Email field */}
            <div className={styles.fieldGroup}>
              <div className={styles.labelGroup}>
                <label htmlFor="email" className={styles.label}>
                  email<span className={styles.asterisk}>*</span>
                </label>
              </div>
              <input
                type="email"
                id="email"
                name="email"
                maxLength={250}
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="your email"
                className={`${styles.input} ${
                  errors.email ? styles.inputError : ""
                }`}
                required
              />
              {errors.email && <InputError error={errors.email} />}
            </div>

            {/* Subject field */}
            <div className={styles.fieldGroup}>
              <div className={styles.labelGroup}>
                <label htmlFor="subject" className={styles.label}>
                  subject<span className={styles.asterisk}>*</span>
                </label>
              </div>
              <input
                type="text"
                id="subject"
                name="subject"
                maxLength={200}
                value={formData.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="message subject"
                className={`${styles.input} ${
                  errors.subject ? styles.inputError : ""
                }`}
                required
              />
              {errors.subject && <InputError error={errors.subject} />}
            </div>

            {/* Message field */}
            <div className={styles.fieldGroup}>
              <div className={styles.labelGroup}>
                <label htmlFor="message" className={styles.label}>
                  message<span className={styles.asterisk}>*</span>
                </label>
              </div>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
                maxLength={2000}
                placeholder="write us here..."
                style={{ height: "300px" }}
                className={`${styles.textarea} ${
                  errors.message ? styles.inputError : ""
                }`}
                required
              />
              {!errors.message && (
                <CharacterCounter
                  currentLength={formData.message.length}
                  maxLength={2000}
                  error={errors.message}
                />
              )}
              {errors.message && <InputError error={errors.message} />}
            </div>

            <SubmitButton
              value={isSubmitting ? "sending..." : "send"}
              disabled={isSubmitting}
              className={styles.submitButton}
            />
          </form>
        </span>
      )}
    </div>
  )
}

export default FeedbackForm
