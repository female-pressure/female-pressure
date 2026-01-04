"use client"

import React, { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { Route } from "next"
import { getMenuItems, type MenuItem } from "../menuItems"

import JoinButton from "../JoinButton"
import MemberArea from "../../member/MemberArea"

import fpLogo from "../../../../public/fp-main-logo.svg"
import headerStyles from "./HeaderDesktop.module.scss"

interface Props {
  isLoggedIn: boolean
  isAdmin: boolean
  isLoading: boolean
}

const menuItems: MenuItem[] = getMenuItems(false)

const homeItem = menuItems.find((item) => item.id === "home")
const loginItem = menuItems.find((item) => item.id === "login")

const HeaderDesktop = ({ isAdmin, isLoggedIn, isLoading }: Props) => {
  const pathname = usePathname()
  const activeMenuItem = pathname === "/" ? "home" : pathname.split("/")[1]

  const [isMemberOpen, setIsMemberOpen] = useState(false)
  const loginTabRef = useRef<HTMLDivElement>(null)
  const [joinButtonPosition, setJoinButtonPosition] = useState<{
    left: number
    width: number
  } | null>(null)

  useEffect(() => {
    function updatePosition() {
      if (loginTabRef.current) {
        const rect = loginTabRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        setJoinButtonPosition({ left: centerX - 40, width: rect.width }) // 40 = radius of JoinButton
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
        className={`${headerStyles.buttonWrapper} ${
          activeMenuItem === "home" ? headerStyles.menuButtonActive : ""
        }`}
        style={{ backgroundColor: homeItem?.color }}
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

      {menuItems
        .filter((item) => item.id !== "home" && item.id !== "login") // exclude home & login
        .map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            className={`${headerStyles.buttonWrapper} ${
              activeMenuItem === item.id ? headerStyles.menuButtonActive : ""
            }`}
            style={{ backgroundColor: item.color }}
          >
            <Link
              key={item.id + idx}
              className={headerStyles.menuButton}
              href={("/" + item.path) as Route}
              passHref
            >
              <div className={headerStyles.menuButtonContent}>
                <span className={headerStyles.menuContent}>{item.label}</span>
              </div>
            </Link>
          </div>
        ))}

      {/* Login tab with ref */}
      <div
        key={`login`}
        ref={loginTabRef}
        className={`${headerStyles.buttonWrapper} ${
          activeMenuItem === "member" ? headerStyles.memberAreaButtonActive : ""
        }`}
        style={{
          backgroundColor: loginItem?.color,
          cursor: "pointer",
          position: "relative",
        }}
      >
        {isAdmin && !isLoading && (
          <Link
            className={headerStyles.adminPill}
            href={"/member/admin" as Route}
            title="Admin area"
          >
            admin
          </Link>
        )}
        {isLoading ? (
          <div className={`${headerStyles.loginPlaceholder}`} />
        ) : (
          <MemberArea
            isLoggedIn={isLoggedIn}
            isAdmin={isAdmin}
            isOpen={isMemberOpen}
            setOpen={setIsMemberOpen}
          />
        )}
      </div>

      {/* Join button below login tab, only if logged out and not loading */}
      {!isLoggedIn && !isLoading && joinButtonPosition && (
        <div
          className={headerStyles.joinButtonWrapper}
          style={{
            left: joinButtonPosition.left,
          }}
        >
          <JoinButton isLoggedIn={false} />
        </div>
      )}
    </div>
  )
}

export default HeaderDesktop
