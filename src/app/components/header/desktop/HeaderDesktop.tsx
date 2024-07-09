import React, { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import headerStyles from "./HeaderDesktop.module.scss"
import "../../../styles/variable.module.sass"
import User from "@/interfaces/User"
import JoinButton from "../JoinButton"

import Link from "next/link"
import Image from "next/image"
import fpLogo from "../../../../../public/fp-main-logo-outline.svg"
import MemberArea from "../../member/MemberArea"

interface MenuItem {
  id: string
  name: string
  color: string
}

interface HeaderProps {
  isLoggedIn: boolean
  isAdmin: boolean
  user: User | null
}

const menuItems: MenuItem[] = [
  { id: "search", name: "Search", color: "#409FAD" },
  { id: "projects", name: "Projects", color: "#3BC0A3" },
  { id: "events", name: "Events", color: "#00FE77" },
  { id: "links", name: "Links", color: "#00FFC5" },
  { id: "about", name: "About", color: "#00FFFD" },
]

const Header: React.FC<HeaderProps> = ({ user, isLoggedIn, isAdmin }) => {
  const pathname = usePathname()
  const initialPath = pathname.split("/").pop() // Get the last part of the path
  const [activeMenuItem, setActiveMenuItem] = useState<string | undefined>(
    initialPath
  )

  useEffect(() => {
    setActiveMenuItem(initialPath)
  }, [initialPath])

  const handleMenuClick = (menuItemId: string) => {
    console.log(menuItemId);
    
    setActiveMenuItem(menuItemId);
  };

  console.log(initialPath)

  return (
    <div className={headerStyles.header}>
      <div
        key={`home`}
        className={`${headerStyles.buttonWrapper} ${activeMenuItem === "home" ? headerStyles.menuButtonActive : ""}`}
        onClick={() => handleMenuClick("home")}
        style={{ backgroundColor: `#89C7C6` }}
      >
        <Link
          key={"home 1"}
          className={headerStyles.menuButton}
          href={"/"}
          passHref
        >
          <Image
            src={fpLogo}
            className={headerStyles.logo}
            alt={"female pressure logo"}
          />
        </Link>
      </div>

      {menuItems.map((item, idx) => (
        <div
          key={`${item}-${idx}`}
          className={`${headerStyles.buttonWrapper} ${activeMenuItem === item.id ? headerStyles.menuButtonActive : ""}`}
          style={{ backgroundColor: item.color }}
          onClick={() => handleMenuClick(item.id)}

        >
          <Link
            key={item.id + idx}
            className={headerStyles.menuButton}
            href={"/" + item.id}
            passHref
          >
            <span className={headerStyles.menuContent}>{item.name}</span>
          </Link>
        </div>
      ))}

      <div
        key={`login`}
        className={`${headerStyles.buttonWrapper} ${activeMenuItem === "login" ? headerStyles.menuButtonActive : ""}`}
        style={{ backgroundColor: "#D8F2F6" }}
        onClick={() => handleMenuClick("login")}
      >
        <div className={headerStyles.menuButton}>
          <MemberArea user={user} isLoggedIn={isLoggedIn} isAdmin={isAdmin} />
        </div>
        <JoinButton isLoggedIn={isLoggedIn} />
      </div>
    </div>
  )
}

export default Header
