"use client"

import type FormError from "@/interfaces/FormError"

import React, { useState } from "react"
import Link from "next/link"
import { ZodError } from "zod"
import { joinStep1Schema } from "@/lib/validation/schemas"
import { fromZodError } from "@/lib/validation"
import { deleteKey } from "@/lib/object"
import styles from "@/components/form/Form.module.scss"
import InputError, { fieldAria } from "@/components/form/InputError"
import SubmitButton from "@/components/form/SubmitButton"

import localStyles from "./styles.module.scss"

const aria = fieldAria("join-start")

interface Props {
  onNext: () => void
}

const Step1: React.FC<Props> = ({ onNext }) => {
  const [acceptedFAQ, setAcceptedFAQ] = useState(false)
  const [acceptedCodeOfConduct, setAcceptedCodeOfConduct] = useState(false)
  const [errors, setErrors] = useState<FormError>({})

  const handleChangeFAQ = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAcceptedFAQ(e.target.checked)
    if (errors.acceptedFAQ) {
      setErrors((prev) => deleteKey(prev, "acceptedFAQ"))
    }
  }

  const handleChangeCodeOfConduct = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setAcceptedCodeOfConduct(e.target.checked)
    if (errors.acceptedCodeOfConduct) {
      setErrors((prev) => deleteKey(prev, "acceptedCodeOfConduct"))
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
        setErrors(formError)
      }
      return false
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onNext()
    }
  }

  return (
    <>
      <h1>join female:pressure</h1>
      <div className={styles.formWrapper}>
        <p style={{ marginBottom: "24px" }}>
          already a female:pressure member? you do not need to join again.{" "}
          <Link href="/member/login" className="clickLink" scroll={true}>
            log in
          </Link>{" "}
          with your existing username and password.
        </p>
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
            <p>
              verify your email address.<sup>1</sup>
            </p>
          </li>
          <li>
            <p>your request will be reviewed by our team.</p>
          </li>
          <li>
            <p>
              upon acceptance, you will receive an email with a link to create
              your account.<sup>1</sup>
            </p>
          </li>
          <li>
            <p>create your account to become a member.</p>
          </li>
        </ol>

        <form onSubmit={handleSubmit} noValidate>
          <div style={{ marginTop: "40px" }}>
            <div className={styles.checkBoxWrapper}>
              <input
                {...aria.props("acceptedFAQ", errors?.acceptedFAQ)}
                type="checkbox"
                id="faq"
                name="faq"
                checked={acceptedFAQ}
                onChange={handleChangeFAQ}
                className={errors.acceptedFAQ ? styles.error : ""}
              />
              <label htmlFor="faq" className={styles.labelRight}>
                i have read the{" "}
                <Link href="/faq" className="clickLink">
                  faq
                </Link>
                <span className={styles.asterisk}>*</span>
              </label>
            </div>
            {errors.acceptedFAQ && (
              <InputError
                id={aria.id("acceptedFAQ")}
                error={errors.acceptedFAQ[0]}
              />
            )}
          </div>

          <div className={styles.fieldGroup}>
            <div className={styles.checkBoxWrapper}>
              <input
                {...aria.props(
                  "acceptedCodeOfConduct",
                  errors?.acceptedCodeOfConduct
                )}
                type="checkbox"
                id="codeOfConduct"
                name="codeOfConduct"
                checked={acceptedCodeOfConduct}
                onChange={handleChangeCodeOfConduct}
                className={errors.acceptedCodeOfConduct ? styles.error : ""}
              />
              <label htmlFor="codeOfConduct" className={styles.labelRight}>
                i have read the{" "}
                <Link href="/code-of-conduct" className="clickLink">
                  code of conduct
                </Link>
                <span className={styles.asterisk}>*</span>
              </label>
            </div>
            {errors.acceptedCodeOfConduct && (
              <InputError
                id={aria.id("acceptedCodeOfConduct")}
                error={errors.acceptedCodeOfConduct[0]}
              />
            )}
          </div>
          <SubmitButton value="next" />
        </form>

        <p className={styles.footnote}>
          <sup>1</sup> if you don't see our emails, please also check your spam
          or junk folder.
        </p>
      </div>
    </>
  )
}

export default Step1
