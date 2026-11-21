import classnames from "classnames"
import React, { useEffect, useRef } from "react"
import styles from "./Hamburger.module.scss"
import headerStyles from "./HeaderMobile.module.scss"
import Link from "next/link"
import JoinButton from "../JoinButton"
import type { Route } from "next"
import { getMenuItems, type MenuItem } from "../menuItems"
import { moveFocus, visibleItems } from "@/lib/arrowKeys"

interface HamburgerProps {
  isMenuOpen: boolean
  isLoginOpen: boolean
  isLoggedIn: boolean
  onToggle: () => void
  onCloseMenu: () => void
}

const menuItems: MenuItem[] = getMenuItems(true).filter(
  (item) => item.id !== "login"
)

const Hamburger: React.FC<HamburgerProps> = ({
  isMenuOpen,
  isLoginOpen,
  isLoggedIn,
  onToggle,
  onCloseMenu,
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  // set by arrow down on the closed hamburger: focus the first item once open
  const focusFirstItem = useRef(false)

  useEffect(() => {
    if (isMenuOpen && focusFirstItem.current) {
      focusFirstItem.current = false
      visibleItems(menuRef.current, "a")[0]?.focus()
    }
  }, [isMenuOpen])

  const handleKeyDown = (ev: React.KeyboardEvent) => {
    if (ev.key === "Escape" && isMenuOpen) {
      onCloseMenu()
      buttonRef.current?.focus()
      return
    }
    if (ev.key !== "ArrowDown" && ev.key !== "ArrowUp") {
      return
    }
    ev.preventDefault()
    const items = visibleItems(menuRef.current, "a")
    if (ev.target === buttonRef.current) {
      if (ev.key !== "ArrowDown") {
        return
      }
      if (isMenuOpen) {
        items[0]?.focus()
      } else {
        focusFirstItem.current = true
        onToggle()
      }
      return
    }
    const step = ev.key === "ArrowDown" ? 1 : -1
    if (!moveFocus(items, ev.target as Element, step) && step === -1) {
      buttonRef.current?.focus()
    }
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isMenuOpen}
        aria-label="menu"
        // hidden while the member area is open
        inert={isLoginOpen}
        onClick={onToggle}
        onKeyDown={handleKeyDown}
        className={classnames(
          styles.hamburger,
          isMenuOpen && styles.open,
          isLoginOpen && styles.hide
        )}
      >
        <span className={styles.line}></span>
        <span className={styles.line}></span>
        <span className={styles.line}></span>
      </button>

      <div
        ref={menuRef}
        inert={!isMenuOpen}
        onKeyDown={handleKeyDown}
        className={classnames(
          headerStyles.dropdownWrapper,
          isMenuOpen && headerStyles.open
        )}
      >
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={classnames(
              headerStyles.menuItemWrapper,
              headerStyles.addHover
            )}
            style={
              {
                backgroundColor: item.color,
                ...(item.id !== "home-mobile" && {
                  "--fp-focus": "black",
                }),
              } as React.CSSProperties
            }
          >
            <Link
              key={item.id}
              className={headerStyles.menuButton}
              href={("/" + item.path) as Route}
              onClick={(ev) => {
                ev.stopPropagation()
                onCloseMenu()
              }}
            >
              <span
                id={item.id}
                className={headerStyles.menuContent}
                style={{ color: item.id === "home-mobile" ? "white" : "black" }}
              >
                {item.label}
              </span>
            </Link>
          </div>
        ))}
        <div className={styles.joinButtonWrapperMobile}>
          <JoinButton
            isLoggedIn={isLoggedIn}
            onClick={onCloseMenu}
            showInMenu
          />
        </div>
      </div>
    </>
  )
}

export default Hamburger
