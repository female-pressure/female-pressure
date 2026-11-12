"use client"

import React, { useRef, memo } from "react"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import classnames from "classnames"
import { useClickOutside } from "@/hooks/useClickOutside"
import { useSession } from "@/lib/auth-client"
import { onOneTimeLinkPage } from "@/lib/app"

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

  useClickOutside([dropdownRef], [() => setOpen(false)], [isOpen])
  const router = useRouter()
  const pathname = usePathname()
  const { refetch } = useSession()

  // stays on the page, so nothing typed in it is lost
  const handleLoggedIn = () => {
    if (onOneTimeLinkPage(pathname) || pathname === "/member/login") {
      window.location.href = "/"
      return
    }
    setOpen(false)
    refetch()
    router.refresh()
  }

  return (
    <div
      className={classnames(styles.memberArea, {
        [styles.isOpen]: isOpen,
        [styles.hide]: hideMenuItem,
      })}
      ref={dropdownRef}
      // keyboard focus moved on; clicks outside are handled above
      onBlur={(ev) => {
        const next = ev.relatedTarget
        if (isOpen && next && !ev.currentTarget.contains(next)) {
          setOpen(false)
        }
      }}
      onKeyDown={(ev) => {
        if (ev.key === "Escape" && isOpen) {
          setOpen(false)
          ev.currentTarget.querySelector("button")?.focus()
        }
      }}
    >
      <div className={styles.buttonWrapper}>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-label={isLoggedIn ? "member menu" : undefined}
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
                alt=""
              />
              {isOpen && <CloseIcon className={styles.closeIcon} />}
            </>
          ) : (
            <span className={styles.loginText}>login</span>
          )}
        </button>
      </div>

      <div
        inert={!isOpen}
        className={classnames(styles.dropdownWrapper, {
          [styles.open]: isOpen,
          [styles.loggedIn]: isLoggedIn,
          [styles.loginDropdown]: !isLoggedIn,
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
          <LoginWrapper setOpen={setOpen} onLoggedIn={handleLoggedIn} />
        )}
      </div>
    </div>
  )
})

export default MemberArea
