"use client"

import React, { useState, useEffect, useRef, memo } from "react"
import User from "@/interfaces/User"
import MemberAreaMenu from "./MemberAreaMenu"
import LoginWrapper from "./LoginWrapper"
import styles from "../header/desktop/HeaderDesktop.module.scss"
import memberStyles from "./MemberArea.module.scss"
import Image from "next/image"

interface Props {
  isAdmin: boolean
  isLoggedIn: boolean
  isMenuOpen?: boolean
  clickLogin?: () => void
}

const MemberArea: React.FC<Props> = memo(function MemberArea({
  isAdmin,
  isLoggedIn,
  isMenuOpen,
  clickLogin,
}) {
  const [open, setOpen] = useState<boolean>(isMenuOpen || false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setOpen(false)
    }
  }

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <div className={memberStyles.memberArea} ref={dropdownRef}>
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
            <span className={styles.menuContent} onClick={clickLogin}>
              login
            </span>
          )}
        </div>
      </div>
      <div
        className={
          memberStyles.dropdownWrapper + (open ? ` ${memberStyles.open}` : "")
        }
      >
        {isLoggedIn ? <MemberAreaMenu isAdmin={isAdmin} /> : <LoginWrapper />}
      </div>
    </div>
  )
})

export default MemberArea
