"use client"

import React, { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { Route } from "next"

import JoinButton from "../JoinButton"
import MemberArea from "../../member/MemberArea"

import fpLogo from "../../../../../public/fp-main-logo.svg"
import headerStyles from "./HeaderDesktop.module.scss"

interface Props {
  isLoggedIn: boolean
  isAdmin: boolean
}

interface MenuItem {
  id: string
  name: string
}

const menuItems: MenuItem[] = [
  { id: "search", name: "search" },
  { id: "projects", name: "projects" },
  { id: "events", name: "events" },
  { id: "links", name: "links" },
  { id: "about", name: "about" },
]

const HeaderDesktop = ({ isAdmin, isLoggedIn }: Props) => {
  const pathname = usePathname()
  // Derive activeMenuItem directly from pathname
  const activeMenuItem = pathname === "/" ? "home" : pathname.split("/")[1]

  const [isMemberOpen, setIsMemberOpen] = useState(false)

  return (
    <div className={headerStyles.header}>
      <div
        key={`home`}
        className={`${headerStyles.buttonWrapper} ${activeMenuItem === "home" ? headerStyles.menuButtonActive : ""}`}
        style={{ backgroundColor: "var(--menu-home)" }}
      >
        <Link
          key={"home 1"}
          className={headerStyles.menuButton}
          href={"/"}
          passHref
        >
          <div className={headerStyles.menuButtonContent}>
            <Image
              src={fpLogo}
              className={headerStyles.logo}
              alt={"female pressure logo"}
            />
          </div>
        </Link>
      </div>

      {menuItems.map((item, idx) => (
        <div
          key={`${item}-${idx}`}
          className={`${headerStyles.buttonWrapper} ${activeMenuItem === item.id ? headerStyles.menuButtonActive : ""}`}
          style={{ backgroundColor: `var(--menu-${item.id})` }}
        >
          <Link
            key={item.id + idx}
            className={headerStyles.menuButton}
            href={("/" + item.id) as Route}
            passHref
          >
            <div className={headerStyles.menuButtonContent}>
              <span className={headerStyles.menuContent}>{item.name}</span>
            </div>
          </Link>
        </div>
      ))}

      <div
        key={`login`}
        className={`${headerStyles.buttonWrapper} ${activeMenuItem === "member" ? headerStyles.memberAreaButtonActive : ""}`}
        style={{ backgroundColor: "var(--menu-login)", cursor: "pointer" }}
      >
        <div>
          <MemberArea
            isLoggedIn={isLoggedIn}
            isAdmin={isAdmin}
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
