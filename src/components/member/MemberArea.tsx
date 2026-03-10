"use client"

import React, { useRef, memo, useEffect } from "react"
import Image from "next/image"
import classnames from "classnames"

import CloseIcon from "./CloseIcon"
import MemberAreaMenu from "./MemberAreaMenu"
import LoginWrapper from "./LoginWrapper"

import styles from "./MemberArea.module.scss"

interface MemberAreaProps {
  isAdmin: boolean
  isLoggedIn: boolean
  hideMenuItem?: boolean
  clickMenuItem?: () => void
  isOpen: boolean
  setOpen: (open: boolean) => void
  dropdownMinHeightPx?: number
}

const MemberArea: React.FC<MemberAreaProps> = memo(function MemberArea({
  isAdmin,
  isLoggedIn,
  hideMenuItem,
  clickMenuItem,
  isOpen,
  setOpen,
  dropdownMinHeightPx,
}) {
  const dropdownRef = useRef<HTMLDivElement>(null)
  const dropdownHeight = dropdownMinHeightPx ? `${dropdownMinHeightPx}px` : null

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
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick)
    }
  }, [setOpen])

  return (
    <div
      className={classnames(styles.memberArea, {
        [styles.isOpen]: isOpen,
        [styles.hide]: hideMenuItem,
      })}
      ref={dropdownRef}
    >
      <div className={styles.buttonWrapper}>
        <div
          onClick={(e) => {
            e.stopPropagation()
            clickMenuItem?.()
            setOpen(!isOpen)
          }}
          className={classnames(styles.menuButton, hideMenuItem && styles.hide)}
        >
          {isLoggedIn ? (
            <>
              <Image
                className={styles.memberIcon}
                src="/symbols/member-symbol.svg"
                width={30}
                height={30}
                alt="Member icon"
              />
              {isOpen && <CloseIcon className={styles.closeIcon} />}
            </>
          ) : (
            <span className={styles.loginText}>login</span>
          )}
        </div>
      </div>

      <div
        className={classnames(styles.dropdownWrapper, {
          [styles.open]: isOpen,
          [styles.loggedIn]: isLoggedIn,
          [styles.loginDropdown]: !isLoggedIn, // only when showing login
        })}
        style={
          dropdownHeight
            ? {
                minHeight: isOpen ? dropdownHeight : 0,
                maxHeight: isOpen ? dropdownHeight : 0,
              }
            : undefined
        }
        onClick={(e) => e.stopPropagation()}
      >
        {isLoggedIn ? (
          <MemberAreaMenu isAdmin={isAdmin} setOpen={setOpen} />
        ) : (
          <LoginWrapper setOpen={setOpen} />
        )}
      </div>
    </div>
  )
})

export default MemberArea
