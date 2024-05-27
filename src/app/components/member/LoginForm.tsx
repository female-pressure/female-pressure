"use client"

import React, { FormEvent, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ApiError } from "@/interfaces/api"
import { useSession } from "@/lib/session"
import styles from "./MemberArea.module.scss"

const LoginForm = () => {
  const router = useRouter()
  const [error, setError] = useState<string | undefined>()
  const [session, setSession] = useSession()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = formData.get("email")
    const password = formData.get("password")

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })

    if (response.ok) {
      const { user } = await response.json()
      const token = ""
      const authentication = { user, token, authenticated: true }
      setSession({ authentication })
      setError(undefined)
    } else {
      const { error } = await response.json()
      setError(error)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" placeholder="email" required={true} />
      <input
        name="password"
        type="password"
        placeholder="password"
        required={true}
      />
      {error && <p className={styles.error}>{error}</p>}
      <Link href="/forgot-password">forgot your password?</Link>
      <input type="submit" value="login"></input>
    </form>
  )
}

export default LoginForm
