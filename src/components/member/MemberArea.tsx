"use client"

import React, { useEffect, useRef, memo } from "react"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import classnames from "classnames"
import { useClickOutside } from "@/hooks/useClickOutside"
import { moveFocus, visibleItems } from "@/lib/arrowKeys"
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
  const tabRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  // set by arrow down on the closed tab: focus the first item once open
  const focusFirstItem = useRef(false)

  useEffect(() => {
    if (isOpen && focusFirstItem.current) {
      focusFirstItem.current = false
      visibleItems(menuRef.current, "a, button, input")[0]?.focus()
    }
  }, [isOpen])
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
          tabRef.current?.focus()
          return
        }
        if (ev.key !== "ArrowDown" && ev.key !== "ArrowUp") {
          return
        }
        const items = visibleItems(menuRef.current, "a, button, input")
        if (ev.target === tabRef.current) {
          if (ev.key !== "ArrowDown") {
            return
          }
          ev.preventDefault()
          if (isOpen) {
            items[0]?.focus()
          } else {
            focusFirstItem.current = true
            clickMenuItem?.()
            setOpen(true)
          }
          return
        }
        // the login form keeps its arrow keys for the text cursor
        if (!isLoggedIn) {
          return
        }
        ev.preventDefault()
        const step = ev.key === "ArrowDown" ? 1 : -1
        if (!moveFocus(items, ev.target as Element, step) && step === -1) {
          tabRef.current?.focus()
        }
      }}
    >
      <div className={styles.buttonWrapper}>
        <button
          ref={tabRef}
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
        ref={menuRef}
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
          <div className={styles.loginRow}>
            <LoginWrapper setOpen={setOpen} onLoggedIn={handleLoggedIn} />
          </div>
        )}
      </div>
    </div>
  )
})

export default MemberArea
