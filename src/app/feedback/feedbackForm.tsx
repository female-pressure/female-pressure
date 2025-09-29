"use client"

import React, { useState } from "react"
import styles from "@/app/components/form/Form.module.scss"
import SubmitButton from "@/app/components/form/SubmitButton"
import { verifyEmailOnlySchema } from "@/lib/zod"
import { ZodError } from "zod"
import { fromZodError } from "@/lib/validation"
import classnames from "classnames"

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
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {}

    const name = formData.name.trim().substring(0, 200)
    const email = formData.email.trim().substring(0, 250)
    const subject = formData.subject.trim().substring(0, 200)
    const message = formData.message.trim().substring(0, 1000)

    if (!name) {
      newErrors.name = "please enter your name."
    }

    try {
      verifyEmailOnlySchema.parse({ email })
    } catch (error) {
      if (error instanceof ZodError) {
        const formError = fromZodError(error)
        newErrors.email = formError.email[0]
      }
    }

    if (!subject) {
      newErrors.subject = "please enter a subject."
    }

    if (!message) {
      newErrors.message = "please enter your message."
    } else if (message.length < 10) {
      newErrors.message = "please enter a message with at least 10 characters."
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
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
              maxLength={200}
              value={formData.name}
              onChange={handleChange}
              placeholder="your name"
              className={`${styles.input} ${
                errors.name ? styles.inputError : ""
              }`}
              required
            />
            {errors.name && (
              <div className={styles.formError}>{errors.name}</div>
            )}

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
                placeholder="your email"
                className={`${styles.input} ${
                  errors.email ? styles.inputError : ""
                }`}
                required
              />
              {errors.email && (
                <div className={styles.formError}>{errors.email}</div>
              )}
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
                placeholder="message subject"
                className={`${styles.input} ${
                  errors.subject ? styles.inputError : ""
                }`}
                required
              />
              {errors.subject && (
                <div className={styles.formError}>{errors.subject}</div>
              )}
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
                maxLength={1000}
                placeholder="write us here..."
                style={{ height: "300px" }}
                className={`${styles.textarea} ${
                  errors.message ? styles.inputError : ""
                }`}
                required
              />
              {!errors.message && (
                <div
                  aria-live="polite"
                  className={classnames(
                    styles.characterCounter,
                    formData.message?.length === 1000 &&
                      styles.characterCounterLimitReached
                  )}
                >
                  {formData.message?.length || 0}/1000
                </div>
              )}
              {errors.message && (
                <div className={styles.formError}>{errors.message}</div>
              )}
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
