"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import styles from "./JoinButton.module.scss"

interface Props {
  isLoggedIn: boolean
  onClick?: () => void
  // mobile menu: show on /join too, the menu covers the form
  showInMenu?: boolean
}

const JoinButton = ({ isLoggedIn, onClick, showInMenu }: Props) => {
  const pathname = usePathname()
  const isJoinFlow =
    (!showInMenu && pathname?.startsWith("/join")) ||
    pathname?.startsWith("/create-account") ||
    pathname?.startsWith("/member/verify-email")

  if (isLoggedIn || isJoinFlow) {
    return null
  }

  return (
    <Link passHref href="/join" className={styles.circle} onClick={onClick}>
      <span>join</span>
    </Link>
  )
}

export default JoinButton
