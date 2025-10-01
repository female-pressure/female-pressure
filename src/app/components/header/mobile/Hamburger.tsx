import classnames from "classnames"
import React from "react"
import styles from "./Hamburger.module.scss"
import headerStyles from "./HeaderMobile.module.scss"
import Link from "next/link"
import JoinButton from "../JoinButton"
import type { Route } from "next"

interface MenuItem {
  id: string
  name: string
}

interface HamburgerProps {
  isMenuOpen: boolean
  isLoginOpen: boolean
  isLoggedIn: boolean
  onCloseMenu: () => void
}

const dropdownItems: MenuItem[] = [
  { id: "home-mobile", name: "home" },
  { id: "search", name: "search" },
  { id: "projects", name: "projects" },
  { id: "events", name: "events" },
  { id: "links", name: "links" },
  { id: "about", name: "about" },
]

const Hamburger: React.FC<HamburgerProps> = ({
  isMenuOpen,
  isLoginOpen,
  isLoggedIn,
  onCloseMenu,
}) => (
  <>
    <div
      className={classnames(
        styles.hamburger,
        isMenuOpen && styles.open,
        isLoginOpen && styles.hide
      )}
    >
      <div className={styles.line}></div>
      <div className={styles.line}></div>
      <div className={styles.line}></div>
    </div>

    <div
      className={classnames(
        headerStyles.dropdownWrapper,
        isMenuOpen && headerStyles.open
      )}
    >
      {dropdownItems.map((item, idx) => (
        <div
          key={`${item}-${idx}`}
          className={classnames(
            headerStyles.buttonWrapper,
            headerStyles.addHover
          )}
          style={{
            backgroundColor: `var(--menu-${item.id})`,
            color: `var(--menu-${item.id}-text, black)`,
          }}
        >
          <Link
            key={item.id}
            className={headerStyles.menuButton}
            href={("/" + item.id) as Route}
            onClick={(ev) => {
              ev.stopPropagation()
              onCloseMenu()
            }}
          >
            <span
              id={item.id}
              className={headerStyles.menuContent}
              style={{ color: `var(--menu-${item.id}-text, black)` }}
            >
              {item.name}
            </span>
          </Link>
        </div>
      ))}
      <JoinButton isLoggedIn={isLoggedIn} />
    </div>
  </>
)

export default Hamburger
