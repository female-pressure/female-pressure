import classnames from "classnames"
import React from "react"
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
  isAdmin: boolean
  onCloseMenu: () => void
}

const adminMenuItem: MenuItem = {
  id: "admin",
  label: "admin",
  path: "member/admin",
  color: "#F82E65",
}

const Hamburger: React.FC<HamburgerProps> = ({
  isMenuOpen,
  isLoginOpen,
  isLoggedIn,
  isAdmin,
  onCloseMenu,
}) => {
  const menuItems: MenuItem[] = [
    ...getMenuItems(true).filter((item) => item.id !== "login"),
    ...(isAdmin ? [adminMenuItem] : []),
  ]

  return (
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
      {menuItems.map((item) => (
        <div
          key={item.id}
          className={classnames(
            headerStyles.menuItemWrapper,
            headerStyles.addHover
          )}
          style={{
            backgroundColor: item.color,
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
              style={{ color: item.id === "home-mobile" ? "#fff" : "#000" }}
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
