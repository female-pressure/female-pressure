"use client"

import React, { useState } from "react"
import Link from "next/link"
import styles from "./styles.module.scss"
import "../../styles/form.module.scss"
import "../../globals.scss"

interface Step2Props {
  onSubmit: (data: { email: string }) => void
}

const Step2: React.FC<Step2Props> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    website: "",
    application: "",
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
  }

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}

    if (!formData.email) newErrors.email = "please fill in your email address."
    if (!formData.firstName)
      newErrors.firstName = "please fill in your first name."
    if (!formData.lastName)
      newErrors.lastName = "please fill in your last name."
    if (!formData.genderQuestion)
      newErrors.genderQuestion = "please answer the question."
    if (formData.genderQuestion === "no" && !formData.genderDetail) {
      newErrors.genderDetail = "please give some details."
    }
    if (!formData.gdprAgreement)
      newErrors.gdprAgreement = "please agree to the GDPR privacy notice."

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    onSubmit(formData)
  }

  return (
    <section>
      <h1>join female:pressure</h1>
      <div className={styles.formWrapper}>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="email" className={styles.labelTop}>
            email*
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="email"
            className={styles.input}
          />
          {errors.email && <p className={styles.error}>{errors.email}</p>}

          <label htmlFor="firstName" className={styles.labelTop}>
            first name*
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="first name"
            className={styles.input}
          />
          {errors.firstName && (
            <p className={styles.error}>{errors.firstName}</p>
          )}

          <label htmlFor="lastName" className={styles.labelTop}>
            last name*
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="last name"
            className={styles.input}
          />
          {errors.lastName && <p className={styles.error}>{errors.lastName}</p>}

          <label htmlFor="website" className={styles.labelTop}>
            link*
          </label>
          <input
            type="url"
            id="website"
            name="website"
            value={formData.website}
            onChange={handleChange}
            placeholder="url"
            className={styles.input}
          />

          <p>
            if you don't have a link to your work, please explain why you want
            to join the network
          </p>

          <label htmlFor="application" className={styles.labelTop}>
            link*
          </label>
          <input
            type="url"
            id="application"
            name="application"
            value={formData.website}
            onChange={handleChange}
            placeholder="motive to join"
            className={styles.input}
          />

          <p>
            are you a woman, AFAB, transgender, transfeminine, transmasculine,
            intersex [+gender optional], genderqueer, gender nonconforming,
            a-gender or/and non-binary? <sup>1</sup>
          </p>
          <div>
            <div className={styles.checkBoxWrapper}>
              <input
                type="radio"
                id="genderQuestionYes"
                name="genderQuestion"
                value="yes"
                checked={formData.genderQuestion === "yes"}
                onChange={handleChange}
                className={styles.customCheckbox}
              />
              <p className={styles.labelRight}>yes</p>
              <input
                type="radio"
                id="genderQuestionNo"
                name="genderQuestion"
                value="no"
                checked={formData.genderQuestion === "no"}
                onChange={handleChange}
                className={styles.customCheckbox}
                style={{ marginLeft: "40px" }}
              />
              <p className={styles.labelRight}>no</p>
            </div>
            {errors.genderQuestion && (
              <p className={styles.error}>{errors.genderQuestion}</p>
            )}

            {formData.genderQuestion === "no" && (
              <>
                <p>if no, please detail</p>
                <input
                  type="text"
                  id="genderDetail"
                  name="genderDetail"
                  value={formData.genderDetail}
                  onChange={handleChange}
                  placeholder="answer"
                  className={styles.input}
                />
                {errors.genderDetail && (
                  <p className={styles.error}>{errors.genderDetail}</p>
                )}
              </>
            )}
          </div>

          <div className={styles.checkBoxWrapper}>
            <input
              type="checkbox"
              id="mailingList"
              name="mailingList"
              checked={formData.mailingList}
              onChange={handleChange}
              className={styles.customCheckbox}
            />
            <p className={styles.labelRight}>
              i want to subscribe to the mailing list <sup>2</sup>
            </p>
          </div>

          <div className={styles.checkBoxWrapper}>
            <input
              type="checkbox"
              id="gdprAgreement"
              name="gdprAgreement"
              checked={formData.gdprAgreement}
              onChange={handleChange}
              className={styles.customCheckbox}
            />
            <p className={styles.labelRight}>
              i agree that my personal data is processed and stored as laid out
              in the <Link href="/gdpr">GDPR privacy notice</Link>
            </p>
          </div>
          {errors.gdprAgreement && (
            <p className={styles.error}>{errors.gdprAgreement}</p>
          )}

          <button type="submit" className={styles.submitButton}>
            request to join
          </button>
        </form>
        <p>
          <sup>1</sup> the growing strength in diversity within the network is a
          constant catalyst for evolution in our language. if you feel that the
          terms used are insufficient, please support us and contact
          info@femalepressure.net with suggestions on how we can change the
          wording for greater inclusivity.
        </p>
        <p>
          <sup>2</sup> the mailing list is a tool for information, enhanced
          communication, and discussion amongst female:pressure members.
        </p>
      </div>
    </section>
  )
}

export default Step2
