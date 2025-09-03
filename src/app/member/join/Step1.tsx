"use client"

import React, { useState } from "react"
import styles from "./styles.module.scss"
import formStyles from "@/app/components/form/Form.module.scss"
import "../../global.scss"
import Link from "next/link"

interface Step1Props {
  onNext: () => void
}

const Step1: React.FC<Step1Props> = ({ onNext }) => {
  const [acceptedFAQ, setAcceptedFAQ] = useState(false)
  const [acceptedCodeOfConduct, setAcceptedCodeOfConduct] = useState(false)
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  const handleChangeFAQ = () => {
    setAcceptedFAQ(!acceptedFAQ)
    if (errors.faq) {
      setErrors((prev) => ({ ...prev, faq: "" }))
    }
  }

  const handleChangeCodeOfConduct = () => {
    setAcceptedCodeOfConduct(!acceptedCodeOfConduct)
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

  const handleNext = () => {
    if (validateForm()) {
      onNext() // Trigger the next step from the parent
    }
  }

  return (
    <div>
      <section>
        <h1>join female:pressure</h1>
        <div>
          <p>
            1. please read our{" "}
            <Link href="/faq" className="clickLink">
              faq
            </Link>{" "}
            and{" "}
            <Link href="/code-of-conduct" className="clickLink">
              code of conduct
            </Link>{" "}
            before joining.
          </p>
          <p>2. fill out the form next and submit your application.</p>
          <p>3. verify your email address.</p>
          <p>4. your request will be reviewed by our team.</p>
          <p>
            5. upon acceptance, you will receive an email with a link to create
            your account and customize your profile.
          </p>
        </div>
        <div className={formStyles.formWrapper}>
          <form>
            <div className={formStyles.checkBoxWrapper}>
              <input
                type="checkbox"
                id="faq"
                checked={acceptedFAQ}
                onChange={handleChangeFAQ}
              />
              <p className={styles.labelRight}>i have read the faq *</p>
            </div>
            {errors.faq && <p className={formStyles.error}>{errors.faq}</p>}

            <div className={formStyles.checkBoxWrapper}>
              <input
                type="checkbox"
                id="codeOfConduct"
                checked={acceptedCodeOfConduct}
                onChange={handleChangeCodeOfConduct}
              />
              <p className={formStyles.labelRight}>
                i have read the code of conduct *
              </p>
            </div>
            {errors.codeOfConduct && (
              <p className={formStyles.error}>{errors.codeOfConduct}</p>
            )}

            <button
              type="button"
              className={formStyles.submitButton}
              onClick={handleNext}
            >
              next
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}

export default Step1
