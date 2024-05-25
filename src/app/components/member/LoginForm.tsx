import React, { FormEvent } from "react"
import { useRouter } from "next/navigation"
import "../../styles/variable.module.sass"
import styles from "./LoginForm.module.scss"
import Link from "next/link"

const LoginForm = () => {
  const router = useRouter()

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
      router.push("/")
    } else {
      // Handle errors
      console.log(response.text)
    }
  }

  return (
    <div className={styles.formWrapper}>
      <form onSubmit={handleSubmit} className={styles.loginForm}>
        <label htmlFor="email" className={styles.label}>
          email / username
        </label>
        <input
          name="email"
          placeholder="email / username"
          required={true}
          type="email"
          className={styles.input}
        />

        <label htmlFor="password" className={styles.label}>
          password
        </label>

        <input
          type="password"
          id="password"
          className={styles.input}
          placeholder="password"
        />

        <button type="submit" className={styles.loginButton}>
          log in
        </button>

        <Link href="/forgot-password" className={styles.forgotPassword}>
          forgot password?
        </Link>
        <hr className={styles.sperator} />
        <div className={styles.joinNetwork}>
          <span>not a member yet? </span>
          <Link href="/join" className={styles.joinLink}>
            join the network
          </Link>
        </div>
      </form>
    </div>
  )
}

export default LoginForm
