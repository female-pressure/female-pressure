"use client"

import React, { useState, useEffect } from "react"
import { useSession } from "@/lib/auth-client"
import JoinButton from "../header/JoinButton"
import styles from "./home.module.scss"

const HomeClientWrapper = () => {
  const { status } = useSession()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Don't render until after hydration to avoid mismatch
  if (!mounted) {
    return null
  }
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
