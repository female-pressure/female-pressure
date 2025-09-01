"use client"

import classnames from "classnames"
import React, { useRef, memo, useEffect } from "react"
import Image from "next/image"
import MemberAreaMenu from "./MemberAreaMenu"
import LoginWrapper from "./LoginWrapper"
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
  const handleOutsideClick = (e: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(e.target as Node)
    ) {
      setOpen(false)
    }
  }

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick)

    // Cleanup function
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick)
    }
  }, [])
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
              src="/symbols/member-symbol.svg"
              width={30}
              height={30}
              alt="member icon"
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
