"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import styles from "./LoginForm.module.scss"
import GdprCheckbox from "./GdprCheckbox"

interface Props {
  token: string
}

const ResetPasswordForm = ({ token }: Props) => {
  const [password, setPassword] = useState("")
  const [gdprConsent, setGdprConsent] = useState(false)
  const router = useRouter()
  const [errors, setErrors] = useState<string[] | undefined>(undefined)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const password = formData.get("password")

    const response = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password, token }),
    })

    if (response.ok) {
      setErrors(undefined)
      router.push("/reset-password-success")
    } else {
      const result = await response.json()
      setErrors(result.errors)
    }
  }

  const isInputValid = password.length >= 8 && gdprConsent

  return (
    <div className={styles.formWrapper}>
      <form onSubmit={handleSubmit} className={styles.loginForm}>
        <input
          name="password"
          type="password"
          value={password}
          onChange={(ev) => setPassword(ev.target.value)}
          placeholder="new password"
          required={true}
          className={styles.input}
        />
{/*         <input
          id="gdpr-consent"
          type="checkbox"
          checked={gdprConsent}
          onChange={(ev) => setGdprConsent(ev.currentTarget.value === "on")}
        />
        <label htmlFor="gdpr-cponsent">I consent to the gdpr</label> */}

        <GdprCheckbox checked={gdprConsent} onChange={setGdprConsent} errorMessage={errors} />
        
        <input
          type="submit"
          value="save new password"
          className={styles.loginButton}
          disabled={!isInputValid}
          title={
            isInputValid
              ? "update password"
              : "please make your sure, your new password is at least 8 characters in length"
          }
        />
      </form>
    </div>
  )
}

export default ResetPasswordForm
