"use client"

import { useEffect, useRef } from "react"
import { useSearchParams } from "next/navigation"
import { useSession, signOut } from "@/lib/auth-client"
import { safeReturnPath } from "@/lib/returnPath"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import LoginWrapper from "@/components/member/LoginWrapper"
import SubmitButton from "@/components/form/SubmitButton"
import InputError from "@/components/form/InputError"
import { sessionEndedError } from "@/lib/validation/errorMessages"
import styles from "./LoginPage.module.scss"

export default function loginPage() {
  const { status, refetch } = useSession()
  const isLoggedIn = status === "authenticated"

  // the guards and the proxy send the page someone was trying to reach along
  // as ?next=, so logging in returns them there instead of the home page
  const searchParams = useSearchParams()
  const returnTo = safeReturnPath(searchParams.get("next"))
  const sessionEnded = searchParams.get("session") === "ended"

  // a session that ended server-side arrives here by router navigation, not by
  // a full page load, so the cached client session still says "authenticated":
  // the header would keep its member icon and the branch below would claim the
  // person is already logged in. read it again, once (refetch's identity is not
  // guaranteed to be stable, and without the ref an unstable one would refetch
  // on every render)
  const hasRefetched = useRef(false)
  useEffect(() => {
    if (sessionEnded && !hasRefetched.current) {
      hasRefetched.current = true
      refetch()
    }
  }, [sessionEnded, refetch])

  const handleLogout = async () => {
    await signOut()
    window.location.href = "/member/login"
  }

  // the query string decides, not the cached session: see the refetch above
  if (isLoggedIn && !sessionEnded) {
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
        {sessionEnded && <InputError error={sessionEndedError} />}
        <LoginWrapper
          noPadding
          showLineBreak={true}
          redirectTo={returnTo ?? undefined}
        />
      </div>
    </>
  )
}
