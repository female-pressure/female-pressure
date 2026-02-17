"use client"

import React from "react"
import { useSession } from "next-auth/react"
import JoinButton from "../header/JoinButton"
import styles from "./home.module.scss"

const HomeClientWrapper = () => {
  const { status } = useSession()

  if (status === "loading") {
    return null
  }
  if (status === "authenticated") {
    return null
  }

  return (
    <div className={styles.mobileJoinButton}>
      <JoinButton isLoggedIn={false} />
    </div>
  )
}

export default HomeClientWrapper
