"use client"

import classnames from "classnames"
import React, { useState, useEffect, useRef, memo } from "react"
import Image from "next/image"
import MemberAreaMenu from "./MemberAreaMenu"
import LoginWrapper from "./LoginWrapper"
import styles from "../header/desktop/HeaderDesktop.module.scss"
import memberStyles from "./MemberArea.module.scss"

interface Props {
  isAdmin: boolean
  isLoggedIn: boolean
  hideMenuItem?: boolean
  clickMenuItem?: () => void
  profileUrl: string
}

const MemberArea: React.FC<Props> = memo(function MemberArea({
  isAdmin,
  isLoggedIn,
  hideMenuItem,
  clickMenuItem,
  profileUrl,
}) {
  const [open, setOpen] = useState<boolean>(hideMenuItem || false)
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
          onClick={clickMenuItem}
          className={classnames(
            styles.menuButton,
            hideMenuItem ? memberStyles.hide : undefined
          )}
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
          memberStyles.dropdownWrapper + (open ? ` ${memberStyles.open}` : "")
        }
      >
        {isLoggedIn ? (
          <MemberAreaMenu
            isAdmin={isAdmin}
            profileUrl={profileUrl}
            setOpen={setOpen}
          />
        ) : (
          <LoginWrapper setOpen={setOpen} />
        )}
      </div>
    </div>
  )
})

export default MemberArea
