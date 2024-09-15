import React, { useState } from "react"
import styles from "./Hamburger.module.scss"
import headerStyles from "./HeaderMobile.module.scss"
import "../../../styles/variable.module.sass"
import Link from "next/link"
import JoinButton from "../JoinButton"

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
}) => {
  const [clickedItem, setClickedItem] = useState<string | null>(null)

  const handleButtonClick = (id: string) => {
    setClickedItem(id)
    setTimeout(() => {
      setClickedItem(null)
    }, 100)
  }

  return (
    <>
      <div
        className={`${styles.hamburger} ${isMenuOpen ? styles.open : ""} ${
          isLoginOpen ? styles.hide : ""
        }`}
      >
        <div className={styles.line}></div>
        <div className={styles.line}></div>
        <div className={styles.line}></div>
      </div>

      <div
        className={
          headerStyles.dropdownWrapper +
          ` ${isMenuOpen ? headerStyles.open : ""}`
        }
      >
        {dropdownItems.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className={
              `${headerStyles.buttonWrapper} ${headerStyles.addHover} ` +
              (clickedItem === item.id ? headerStyles.clicked : "")
            }
            onClick={() => handleButtonClick(item.id)}
            style={{
              backgroundColor: clickedItem === item.id ? "white" : item.bgColor,
              color: clickedItem === item.id ? item.bgColor : item.color,
            }}
          >
            <Link
              key={item.id + idx}
              className={headerStyles.menuButton}
              href={"/" + item.id}
              passHref
            >
              <span
                id={item.id}
                style={{
                  color: clickedItem === item.id ? item.bgColor : item.color,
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
}

export default Hamburger
