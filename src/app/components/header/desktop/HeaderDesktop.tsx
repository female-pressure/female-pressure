import React from "react"
import headerStyles from "./HeaderDesktop.module.scss"
import "../../../styles/variable.module.sass";
import Link from "next/link"
import Image from "next/image"
import fpLogo from "../../../../../public/fp-main-logo-outline.svg"
import LoginButton from "../mobile/LoginButton";

interface MenuItem {
  id: string
  name: string
  color: string
}

interface HeaderProps {
  isLoggedIn: boolean
  isAdmin: boolean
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

const Header: React.FC<HeaderProps> = ({isLoggedIn, isAdmin}) => {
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
            {((item.id === "login")&&isLoggedIn) ? <LoginButton isLoggedIn={isLoggedIn} isAdmin={isAdmin} isLoginOpen={false}/> :
            <>
            <span className={headerStyles.menuContent}>{item.name}</span>
            {item.id === "" ? (
              <Image
                src={fpLogo}
                className={headerStyles.logo}
                alt={"female pressure logo"}
              />
            ) : null}
            </>
            }
          </Link>

          {/*if not logged in, add circle to the menu */}
          {((item.id === "login")&&!isLoggedIn) ? (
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
