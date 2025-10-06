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
  path: string
}

interface HamburgerProps {
  isMenuOpen: boolean
  isLoginOpen: boolean
  isLoggedIn: boolean
  onCloseMenu: () => void
}

const dropdownItems: MenuItem[] = [
  { id: "home-mobile", name: "home", path: "home" },
  { id: "search", name: "search", path: "search" },
  { id: "projects", name: "projects", path: "projects" },
  { id: "events", name: "events", path: "events" },
  { id: "links", name: "links", path: "links" },
  { id: "about", name: "about", path: "about" },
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
      {dropdownItems.map((item) => (
        <div
          key={item.id}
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
            href={("/" + item.path) as Route}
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
      <div className={styles.joinButtonWrapperMobile}>
        <JoinButton isLoggedIn={isLoggedIn} />
      </div>
    </div>
  </>
)

export default Hamburger
