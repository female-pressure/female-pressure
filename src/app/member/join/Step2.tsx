"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ZodError } from "zod"
import styles from "@/app/components/form/Form.module.scss"
import localStyles from "./styles.module.scss"
import InputError from "@/app/components/form/InputError"
import SubmitButton from "@/app/components/form/SubmitButton"
import { joinFormSchema } from "@/lib/zod"
import { fromZodError } from "@/lib/validation"
import "../../global.scss"

interface Step2Props {
  onSubmit: (data: { email: string }) => void
}

const Step2: React.FC<Step2Props> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    website: "",
    joinMotive: "",
    genderQuestion: "",
    genderDetail: "",
    mailingList: false,
    gdprAgreement: false,
  })

  const [errors, setErrors] = useState<{ [key: string]: string }>({})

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
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }

    // Clear the either/or validation error when user fills either website or joinMotive
    if (
      (name === "website" || name === "joinMotive") &&
      (errors.website || errors.joinMotive)
    ) {
      setErrors((prev) => ({
        ...prev,
        website: "",
        joinMotive: "",
      }))
    }
  }

  const validateForm = () => {
    try {
      joinFormSchema.parse(formData)
      setErrors({})
      return true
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    onSubmit(formData)
  }

  return (
    <div className={localStyles.joinStep}>
      <h1>join female:pressure</h1>
      <form onSubmit={handleSubmit} className={styles.formWrapper} noValidate>
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="email" className={styles.label}>
              email*
            </label>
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

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="firstName" className={styles.label}>
              first name*
            </label>
          </div>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="first name"
            className={`${styles.input} ${errors.firstName ? styles.inputError : ""}`}
          />
          {errors.firstName && <InputError error={errors.firstName} />}
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="lastName" className={styles.label}>
              last name*
            </label>
          </div>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="last name"
            className={`${styles.input} ${errors.lastName ? styles.inputError : ""}`}
          />
          {errors.lastName && <InputError error={errors.lastName} />}
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="website" className={styles.label}>
              link to your work
            </label>
          </div>
          <input
            type="url"
            id="website"
            name="website"
            value={formData.website}
            onChange={handleChange}
            placeholder="url"
            className={`${styles.input} ${errors.website ? styles.inputError : ""}`}
          />
          {errors.website && <InputError error={errors.website} />}
        </div>

        <p>
          if you don't have a link to your work, please explain why you want to
          join the network:
        </p>

        <div className={styles.formGroup}>
          <input
            type="text"
            id="joinMotive"
            name="joinMotive"
            value={formData.joinMotive}
            onChange={handleChange}
            placeholder="motive to join"
            className={`${styles.input} ${errors.joinMotive ? styles.inputError : ""}`}
          />
          {errors.joinMotive && <InputError error={errors.joinMotive} />}
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <p>
              are you a woman, AFAB, transgender, transfeminine, transmasculine,
              intersex [+gender optional], genderqueer, gender nonconforming,
              a-gender or/and non-binary? <sup>1</sup>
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
              className={localStyles.customCheckbox}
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
              className={localStyles.customCheckbox}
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
          <div className={styles.formGroup}>
            <div className={styles.labelGroup}>
              <label className={styles.label}>if no, please detail</label>
            </div>
            <input
              type="text"
              id="genderDetail"
              name="genderDetail"
              value={formData.genderDetail}
              onChange={handleChange}
              placeholder="answer"
              className={`${styles.input} ${errors.genderDetail ? styles.inputError : ""}`}
            />
            {errors.genderDetail && <InputError error={errors.genderDetail} />}
          </div>
        )}

        <div className={styles.formGroup}>
          <div className={styles.checkBoxWrapper}>
            <input
              type="checkbox"
              id="mailingList"
              name="mailingList"
              checked={formData.mailingList}
              onChange={handleChange}
              className={localStyles.customCheckbox}
            />
            <label htmlFor="mailingList" className={styles.labelRight}>
              i want to subscribe to the mailing list <sup>2</sup>
            </label>
          </div>
        </div>

        <div className={styles.formGroup} style={{ marginBottom: "0" }}>
          <div className={styles.checkBoxWrapper}>
            <input
              type="checkbox"
              id="gdprAgreement"
              name="gdprAgreement"
              checked={formData.gdprAgreement}
              onChange={handleChange}
              className={`${localStyles.customCheckbox} ${errors.gdprAgreement ? styles.error : ""}`}
            />
            <label htmlFor="gdprAgreement" className={styles.labelRight}>
              i agree that my personal data is processed and stored as laid out
              in the{" "}
              <Link href="/gdpr" className="clickLink">
                GDPR privacy notice
              </Link>
            </label>
          </div>
          {errors.gdprAgreement && <InputError error={errors.gdprAgreement} />}
        </div>

        <SubmitButton value="request to join" />
      </form>

      <div style={{ marginTop: "20px" }}>
        <p>
          <sup>1</sup> the growing strength in diversity within the network is a
          constant catalyst for evolution in our language. if you feel that the
          terms used are insufficient, please support us and contact{" "}
          <Link className="clickLink" href="mailto:info@femalepressure.net">
            info@femalepressure.net
          </Link>{" "}
          with suggestions on how we can change the wording for greater
          inclusivity.
        </p>
        <p>
          <sup>2</sup> the mailing list is a tool for information, enhanced
          communication, and discussion amongst female:pressure members.
        </p>
      </div>
    </div>
  )
}

export default Step2
