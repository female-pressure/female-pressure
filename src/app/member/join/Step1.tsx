"use client"

import React, { useState } from "react"
import styles from "@/app/components/form/Form.module.scss"
import localStyles from "./Step1.module.scss"
import InputError from "@/app/components/form/InputError"
import SubmitButton from "@/app/components/form/SubmitButton"
import "../../global.scss"
import Link from "next/link"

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
    const newErrors: { [key: string]: string } = {}
    if (!acceptedFAQ) newErrors.faq = "please confirm that you read the faq."
    if (!acceptedCodeOfConduct)
      newErrors.codeOfConduct =
        "please confirm that you read the code of conduct."
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onNext() // Trigger the next step from the parent
    }
  }

  return (
    <div>
      <section>
        <h1>join female:pressure</h1>
        <ol className={localStyles.list}>
          <li>
            please read our{" "}
            <Link href="/faq" className="clickLink">
              faq
            </Link>{" "}
            and{" "}
            <Link href="/code-of-conduct" className="clickLink">
              code of conduct
            </Link>{" "}
            before joining.
          </li>
          <li>fill out the form next and submit your application.</li>
          <li>verify your email address.</li>
          <li>your request will be reviewed by our team.</li>
          <li>
            upon acceptance, you will receive an email with a link to create
            your account and customize your profile.
          </li>
        </ol>
        <div className={styles.formWrapper}>
          <form onSubmit={handleSubmit} className={styles.inputForm} noValidate>
            <div className={styles.fieldGroup}>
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
                  *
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
                  *
                </label>
              </div>
              {errors.codeOfConduct && (
                <InputError error={errors.codeOfConduct} />
              )}
            </div>

            <SubmitButton value="next" />
          </form>
        </div>
      </section>
    </div>
  )
}

export default Step1
