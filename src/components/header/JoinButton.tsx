"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import styles from "./JoinButton.module.scss"

interface Props {
  isLoggedIn: boolean
}

const JoinButton: React.FC<Props> = ({ isLoggedIn }) => {
  const pathname = usePathname()
  const isJoinFlow =
    pathname?.startsWith("/join") || pathname?.startsWith("/create-account")

  if (isLoggedIn || isJoinFlow) {
    return null
  }

  return (
    <Link passHref href="/join" className={styles.circle}>
      <span className={""}>join</span>
    </Link>
  )
}

export default JoinButton
