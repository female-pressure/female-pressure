"use client"

import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import ScrollToTopOnMount from "../components/shared/ScrollToTopOnMount"
import LoginWrapper from "../components/member/LoginWrapper"
import SubmitButton from "../components/form/SubmitButton"
import styles from "./page.module.scss"

export default function loginPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const isLoggedIn = status === "authenticated"

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/login" })
  }

  if (isLoggedIn) {
    return (
      <>
        <ScrollToTopOnMount />
        <h1>login</h1>
        <div className={styles.loginPageContainer}>
          <p style={{ marginBottom: "0px" }}>you are already logged in.</p>
          <div onClick={handleLogout}>
            <SubmitButton value="log out" />
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <ScrollToTopOnMount />
      <h1>login</h1>
      <div className={styles.loginPageContainer}>
        <LoginWrapper setOpen={() => {}} redirectTo="/" />
      </div>
    </>
  )
}
