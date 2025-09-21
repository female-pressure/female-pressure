"use client"

import React, { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { Route } from "next"

import JoinButton from "../JoinButton"
import MemberArea from "../../member/MemberArea"

import fpLogo from "../../../../../public/fp-main-logo.svg"
import headerStyles from "./HeaderDesktop.module.scss"
import "../../../styles/variables.module.scss"

interface Props {
  isLoggedIn: boolean
  isAdmin: boolean
  profileUrl: string
}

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

const HeaderDesktop = ({ isAdmin, isLoggedIn, profileUrl }: Props) => {
  const pathname = usePathname()
  const initialPath = pathname.split("/")[1] // Get the first word after the initial "/"
  const [activeMenuItem, setActiveMenuItem] = useState<string | undefined>(
    initialPath
  )
  const [isMemberOpen, setIsMemberOpen] = useState(false)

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
            href={("/" + item.id) as Route}
            passHref
          >
            <span className={headerStyles.menuContent}>{item.name}</span>
          </Link>
        </div>
      ))}

      <div
        key={`login`}
        className={`${headerStyles.buttonWrapper} ${activeMenuItem === "member" ? headerStyles.memberAreaButtonActive : ""}`}
        style={{ backgroundColor: "#D8F2F6", cursor: "pointer" }}
      >
        <div>
          <MemberArea
            isLoggedIn={isLoggedIn}
            isAdmin={!!isAdmin}
            profileUrl={profileUrl}
            isOpen={isMemberOpen}
            setOpen={setIsMemberOpen}
          />
        </div>
        <JoinButton isLoggedIn={isLoggedIn} />
      </div>
    </div>
  )
}

export default HeaderDesktop
