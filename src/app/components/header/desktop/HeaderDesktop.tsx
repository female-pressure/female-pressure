"use client"

import React, { useContext, useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuthentication } from "@/context/authentication"

import type User from "@/interfaces/User"

import JoinButton from "../JoinButton"
import MemberArea from "../../member/MemberArea"

import fpLogo from "../../../../../public/fp-main-logo.svg"
import headerStyles from "./HeaderDesktop.module.scss"
import "../../../styles/variable.module.sass"

interface MenuItem {
  id: string
  name: string
  color: string
}

const menuItems: MenuItem[] = [
  { id: "search", name: "Search", color: "#409FAD" },
  { id: "projects", name: "Projects", color: "#3BC0A3" },
  { id: "events", name: "Events", color: "#00FE77" },
  { id: "links", name: "Links", color: "#00FFC5" },
  { id: "about", name: "About", color: "#00FFFD" },
]

const Header = () => {
  const pathname = usePathname()
  const initialPath = pathname.split("/")[1] // Get the first word after the initial "/"
  const { authentication } = useAuthentication()
  const [activeMenuItem, setActiveMenuItem] = useState<string | undefined>(
    initialPath
  )
  const isLoggedIn = !!authentication
  const isAdmin = isLoggedIn && authentication.user.adminStatus === "admin"

  useEffect(() => {
    setActiveMenuItem(initialPath)
  }, [initialPath])

  const handleMenuClick = (menuItemId: string) => {
    setActiveMenuItem(menuItemId)
  }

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
        className={`${headerStyles.buttonWrapper} ${activeMenuItem === "loginflow" ? headerStyles.menuButtonActive : ""}`}
        style={{ backgroundColor: "#D8F2F6", cursor: "pointer" }}
      >
        <div>
          <MemberArea isLoggedIn={isLoggedIn} isAdmin={isAdmin} />
        </div>
        <JoinButton isLoggedIn={isLoggedIn} />
      </div>
    </div>
  )
}

export default Header
