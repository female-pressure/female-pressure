"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { Route } from "next"
import { getMenuItems, type MenuItem } from "../menuItems"

import { MemberTab } from "./MemberTab"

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
              priority
            />
          </div>
        </Link>
      </div>

      {menuItems
        .filter((item) => item.id !== "home" && item.id !== "login")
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

      <MemberTab
        isLoggedIn={isLoggedIn}
        isAdmin={isAdmin}
        isLoading={isLoading}
        isActive={activeMenuItem === "member"}
        backgroundColor={loginItem?.color}
      />
    </div>
  )
}

export default HeaderDesktop
