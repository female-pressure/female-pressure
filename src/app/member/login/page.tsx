"use client"

import { useSession, signOut } from "next-auth/react"
import ScrollToTopOnMount from "../../components/shared/ScrollToTopOnMount"
import LoginWrapper from "../../components/member/LoginWrapper"
import SubmitButton from "../../components/form/SubmitButton"
import styles from "./LoginPage.module.scss"

export default function loginPage() {
  const { status } = useSession()
  const isLoggedIn = status === "authenticated"

  const handleLogout = async () => {
    await signOut({ redirectTo: "/member/login" })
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
        <LoginWrapper setOpen={() => {}} redirectTo="/" noPadding />
      </div>
    </>
  )
}
