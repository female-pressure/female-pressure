"use client"

import React, { useState } from "react"
import { ZodError } from "zod"
import styles from "@/components/form/Form.module.scss"
import localStyles from "./styles.module.scss"
import InputError from "@/components/form/InputError"
import SubmitButton from "@/components/form/SubmitButton"
import { joinStep1Schema } from "@/lib/validation/schemas"
import { fromZodError } from "@/lib/validation"
import Link from "next/link"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"

interface Step1Props {
  onNext: () => void
}

const Step1: React.FC<Step1Props> = ({ onNext }) => {
  const [acceptedFAQ, setAcceptedFAQ] = useState(false)
  const [acceptedCodeOfConduct, setAcceptedCodeOfConduct] = useState(false)
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  const handleChangeFAQ = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAcceptedFAQ(e.target.checked)
    if (errors.faq) {
      setErrors((prev) => ({ ...prev, faq: "" }))
    }
  }

  const handleChangeCodeOfConduct = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setAcceptedCodeOfConduct(e.target.checked)
    if (errors.codeOfConduct) {
      setErrors((prev) => ({ ...prev, codeOfConduct: "" }))
    }
  }

  const validateForm = () => {
    try {
      joinStep1Schema.parse({
        acceptedFAQ,
        acceptedCodeOfConduct,
      })
      setErrors({})
      return true
    } catch (error) {
      if (error instanceof ZodError) {
        const formError = fromZodError(error)
        const newErrors: { [key: string]: string } = {}

        // Convert array errors to single strings and map field names
        Object.entries(formError).forEach(([key, messages]) => {
          if (Array.isArray(messages) && messages.length > 0) {
            // Map acceptedFAQ to faq and acceptedCodeOfConduct to codeOfConduct
            const errorKey = key === "acceptedFAQ" ? "faq" : "codeOfConduct"
            newErrors[errorKey] = messages[0]
          }
        })

        setErrors(newErrors)
      }
      return false
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onNext() // Trigger the next step from the parent
    }
  }

  return (
    <>
      <ScrollToTopOnMount />
      <h1>join female:pressure</h1>
      <div className={styles.formWrapper}>
        <ol className={localStyles.list}>
          <li>
            <p>
              please read our{" "}
              <Link href="/faq" className="clickLink">
                faq
              </Link>{" "}
              and{" "}
              <Link href="/code-of-conduct" className="clickLink">
                code of conduct
              </Link>{" "}
              before joining.
            </p>
          </li>
          <li>
            <p>fill out the form next and submit your application.</p>
          </li>
          <li>
            <p>verify your email address.</p>
          </li>
          <li>
            <p>your request will be reviewed by our team.</p>
          </li>
          <li>
            <p>
              upon acceptance, you will receive an email with a link to create
              your account and customize your profile. if you don't see the
              email within a week, please also check your spam or junk folder.
            </p>
          </li>
        </ol>

        <form onSubmit={handleSubmit} noValidate>
          <div style={{ marginTop: "40px" }}>
            <div className={styles.checkBoxWrapper}>
              <input
                type="checkbox"
                id="faq"
                name="faq"
                checked={acceptedFAQ}
                onChange={handleChangeFAQ}
                className={errors.faq ? styles.error : ""}
              />
              <label htmlFor="faq" className={styles.labelRight}>
                i have read the{" "}
                <Link href="/faq" className="clickLink">
                  faq
                </Link>
                <span className={styles.asterisk}>*</span>
              </label>
            </div>
            {errors.faq && <InputError error={errors.faq} />}
          </div>

          <div className={styles.fieldGroup}>
            <div className={styles.checkBoxWrapper}>
              <input
                type="checkbox"
                id="codeOfConduct"
                name="codeOfConduct"
                checked={acceptedCodeOfConduct}
                onChange={handleChangeCodeOfConduct}
                className={errors.codeOfConduct ? styles.error : ""}
              />
              <label htmlFor="codeOfConduct" className={styles.labelRight}>
                i have read the{" "}
                <Link href="/code-of-conduct" className="clickLink">
                  code of conduct
                </Link>
                <span className={styles.asterisk}>*</span>
              </label>
            </div>
            {errors.codeOfConduct && (
              <InputError error={errors.codeOfConduct} />
            )}
          </div>
          <SubmitButton value="next" />
        </form>
      </div>
    </>
  )
}

export default Step1
