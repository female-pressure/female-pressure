import classnames from "classnames"
import React, { useRef } from "react"
import styles from "./Hamburger.module.scss"
import headerStyles from "./HeaderMobile.module.scss"
import Link from "next/link"
import JoinButton from "../JoinButton"
import type { Route } from "next"
import { getMenuItems, type MenuItem } from "../menuItems"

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

  const handleKeyDown = (ev: React.KeyboardEvent) => {
    if (ev.key === "Escape" && isMenuOpen) {
      onCloseMenu()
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
          <JoinButton isLoggedIn={isLoggedIn} />
        </div>
      </div>
    </>
  )
}

export default Hamburger
