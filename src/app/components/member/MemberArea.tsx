"use client"

import classnames from "classnames"
import React, { useRef, memo } from "react"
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
  isOpen: boolean
  setOpen: (open: boolean) => void
}

const MemberArea: React.FC<Props> = memo(function MemberArea({
  isAdmin,
  isLoggedIn,
  hideMenuItem,
  clickMenuItem,
  profileUrl,
  isOpen,
  setOpen,
}) {
  const dropdownRef = useRef<HTMLDivElement>(null)

  return (
    <div className={memberStyles.memberArea} ref={dropdownRef}>
      <div className={memberStyles.buttonWrapper}>
        <div
          onClick={(e) => {
            e.stopPropagation()
            clickMenuItem?.()
            setOpen(!isOpen)
          }}
          className={classnames(
            memberStyles.menuButton,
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
            <span className={memberStyles.mobileLogin}>login</span>
          )}
        </div>
      </div>
      <div
        className={
          memberStyles.dropdownWrapper + (isOpen ? ` ${memberStyles.open}` : "")
        }
        onClick={(e) => e.stopPropagation()}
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
