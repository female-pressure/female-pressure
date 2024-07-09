"use client"
import React, { useState, useEffect } from "react"
import { useSession } from "@/lib/session"
import User from "@/interfaces/User"
import MemberAreaMenu from "./MemberAreaMenu"
import LoginWrapper from './LoginWrapper';
import styles from "../header/desktop/HeaderDesktop.module.scss"
import memberStyles from "./MemberArea.module.scss"
import Image from "next/image"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faUserCircle } from "@fortawesome/free-solid-svg-icons"

interface Props {
  user: User | null
  isAdmin: boolean
  isLoggedIn: boolean
  isMenuOpen?: boolean
}

const MemberArea: React.FC<Props> = ({ isLoggedIn, isAdmin, isMenuOpen }) => {
  const [open, setOpen] = useState<boolean>(false)

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.metaKey && event.shiftKey) {
      if (event.key === ";") {
        setOpen((prev) => !prev)
      }
    }
  }

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  return (
    <div className={memberStyles.memberArea}>
      <div className={styles.buttonWrapper} onClick={() => setOpen(!open)}>
        <div
          className={
            styles.menuButton + ` ${isMenuOpen ? memberStyles.hide : ""}`
          }
        >
          {isLoggedIn ? (
            <Image
              src="/symbols/login-symbol.svg"
              width={30}
              height={30}
              alt="Login icon"
            />
          ) : (
            <span className={styles.menuContent}>login</span>
          )}
        </div>
      </div>
      <div
        className={
          memberStyles.dropdownWrapper + ` ${open ? memberStyles.open : ""}`
        }
      >
        {isLoggedIn ? <MemberAreaMenu isAdmin={isAdmin} /> : <LoginWrapper/>}
      </div>
    </div>
  )
}

export default MemberArea
