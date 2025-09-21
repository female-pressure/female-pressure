import classnames from "classnames"
import React from "react"
import styles from "./Hamburger.module.scss"
import headerStyles from "./HeaderMobile.module.scss"
import "../../../styles/variables.module.scss"
import Link from "next/link"
import JoinButton from "../JoinButton"
import type { Route } from "next"

interface MenuItem {
  id: string
  name: string
  bgColor: string
  color: string
}

interface HamburgerProps {
  isMenuOpen: boolean
  isLoginOpen: boolean
  isLoggedIn: boolean
  onCloseMenu: () => void
}

const dropdownItems: MenuItem[] = [
  { id: "home", name: "Home", bgColor: "#077377", color: "white" },
  { id: "search", name: "Search", bgColor: "#409FAD", color: "black" },
  { id: "projects", name: "Projects", bgColor: "#3BC0A3", color: "black" },
  { id: "events", name: "Events", bgColor: "#00FE77", color: "black" },
  { id: "links", name: "Links", bgColor: "#00FFC5", color: "black" },
  { id: "about", name: "About", bgColor: "#00FFFD", color: "black" },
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
            backgroundColor: item.bgColor,
            color: item.color,
          }}
        >
          <Link
            key={item.id}
            className={headerStyles.menuButton}
            href={("/" + item.id) as Route}
            onClick={(ev) => {
              ev.stopPropagation() // optional
              onCloseMenu() // closes menu on click
            }}
          >
            <span
              id={item.id}
              style={{
                color: item.color,
              }}
              className={headerStyles.menuContent}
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
