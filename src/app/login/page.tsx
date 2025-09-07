"use client"

import { useEffect } from "react"
import ScrollToTopOnMount from "../components/shared/ScrollToTopOnMount"
import LoginWrapper from "../components/member/LoginWrapper"
import styles from "./page.module.scss"

export default function loginPage() {
  useEffect(() => {
    document.title = "login : female:pressure"
  }, [])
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
