"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import ScrollToTopOnMount from "../components/shared/ScrollToTopOnMount"
import LoginWrapper from "../components/member/LoginWrapper"
import styles from "./page.module.scss"

export default function loginPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const isLoggedIn = status === "authenticated"

  if (isLoggedIn) {
    return (
      <>
        <ScrollToTopOnMount />
        <h1>login</h1>
        <div className={styles.loginPageContainer}>
          <p>You are already logged in.</p>
        </div>
      </>
    )
  }

  return (
    <>
      <ScrollToTopOnMount />
      <h1>login</h1>
      <div className={styles.loginPageContainer}>
        <LoginWrapper setOpen={() => {}} />
      </div>
    </>
  )
}
