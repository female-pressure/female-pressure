import React from "react"
import headerStyles from "./HeaderDesktop.module.scss"
import "../../../styles/variable.module.sass";
import Link from "next/link"
import Image from "next/image"
import fpLogo from "../../../../../public/fp-main-logo-outline.svg"

interface MenuItem {
  id: string
  name: string
  color: string
}

const menuItems: MenuItem[] = [
  { id: "", name: "", color: "#89C7C6" },
  { id: "search", name: "Search", color: "#409FAD" },
  { id: "projects", name: "Projects", color: "#3BC0A3" },
  { id: "events", name: "Events", color: "#00FE77" },
  { id: "links", name: "Links", color: "#00FFC5" },
  { id: "about", name: "About", color: "#00FFFD" },
  { id: "login", name: "Login", color: "#D8F2F6" },
]

const Header: React.FC = () => {
  return (
    <div className={headerStyles.header}>
      {menuItems.map((item, idx) => (
        <div
          key={`${item}-${idx}`}
          className={headerStyles.buttonWrapper}
          style={{ backgroundColor: item.color }}
        >
          <Link
            key={item.id + idx}
            className={headerStyles.menuButton}
            href={"/" + item.id}
            passHref
          >
            <span className={headerStyles.menuContent}>{item.name}</span>
            {item.id === "" ? (
              <Image
                src={fpLogo}
                className={headerStyles.logo}
                alt={"female pressure logo"}
              />
            ) : null}
          </Link>

          {item.id === "login" ? (
            <Link passHref href="/join" className={headerStyles.circle}>
              <span className={headerStyles.menuContent}>join</span>
            </Link>
          ) : null}
        </div>
      ))}
    </div>
  )
}

export default Header
