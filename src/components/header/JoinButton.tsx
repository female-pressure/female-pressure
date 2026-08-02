"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import styles from "./JoinButton.module.scss"

interface Props {
  isLoggedIn: boolean
}

const JoinButton = ({ isLoggedIn }: Props) => {
  const pathname = usePathname()
  const isJoinFlow =
    pathname?.startsWith("/join") ||
    pathname?.startsWith("/create-account") ||
    pathname?.startsWith("/member/verify-email")

  if (isLoggedIn || isJoinFlow) {
    return null
  }

  return (
    <Link passHref href="/join" className={styles.circle}>
      <span>join</span>
    </Link>
  )
}

export default JoinButton
