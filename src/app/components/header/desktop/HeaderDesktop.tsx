"use client"

import React, { useState, useEffect, useRef } from "react"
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
  const activeMenuItem = pathname === "/" ? "home" : pathname.split("/")[1]

  const [isMemberOpen, setIsMemberOpen] = useState(false)
  const loginTabRef = useRef<HTMLDivElement>(null)
  const [joinBtnPos, setJoinBtnPos] = useState({ left: 0, width: 0 })

  useEffect(() => {
    function updatePosition() {
      if (loginTabRef.current) {
        const rect = loginTabRef.current.getBoundingClientRect()
        const headerRect =
          loginTabRef.current.offsetParent?.getBoundingClientRect()
        if (!headerRect) return

        const leftRelativeToHeader = rect.left - headerRect.left
        setJoinBtnPos({ left: leftRelativeToHeader, width: rect.width })
      }
    }

    updatePosition()
    window.addEventListener("resize", updatePosition)
    return () => window.removeEventListener("resize", updatePosition)
  }, [])

  return (
    <div className={headerStyles.header}>
      {/* Home tab with logo */}
      <div
        key={`home`}
        className={`${headerStyles.buttonWrapper} ${activeMenuItem === "home" ? headerStyles.menuButtonActive : ""}`}
        style={{ backgroundColor: "var(--menu-home)" }}
      >
        <Link
          key={"home-link"}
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

      {/* Other menu items */}
      {menuItems.map((item, idx) => (
        <div
          key={`${item.id}-${idx}`}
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

      {/* Login tab with ref */}
      <div
        key={`login`}
        ref={loginTabRef}
        className={`${headerStyles.buttonWrapper} ${activeMenuItem === "member" ? headerStyles.memberAreaButtonActive : ""}`}
        style={{
          backgroundColor: "var(--menu-login)",
          cursor: "pointer",
          position: "relative",
        }}
      >
        <MemberArea
          isLoggedIn={isLoggedIn}
          isAdmin={isAdmin}
          isOpen={isMemberOpen}
          setOpen={setIsMemberOpen}
        />
      </div>

      {/* Join button absolutely positioned */}
      {!isLoggedIn && (
        <div
          className={headerStyles.joinButtonWrapper}
          style={{
            left: joinBtnPos.left + joinBtnPos.width / 2 - 40, // 40 is half the join button's width (80px)
            top: -50, // position below header height
          }}
        >
          <JoinButton isLoggedIn={isLoggedIn} />
        </div>
      )}
    </div>
  )
}

export default HeaderDesktop
