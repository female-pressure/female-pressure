"use client"

import type User from "@/interfaces/User"

import React, { useState } from "react"
import { useSession } from "next-auth/react"

import Hamburger from "./Hamburger"
import MemberArea from "../../member/MemberArea"

import FPLogo from "./FPLogo"
import headerStyles from "./HeaderMobile.module.scss"
import "../../../styles/variable.module.sass"

const HeaderMobile = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const isAnythingOpen = isMenuOpen || isLoginOpen
  const { data, status } = useSession()
  const isLoggedIn = status === "authenticated"
  const isAdmin = data && data.user.adminStatus === "admin"

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
    setIsLoginOpen(false)
  }

  const toggleLogin = () => {
    setIsLoginOpen(!isLoginOpen)
    setIsMenuOpen(false)
  }

  return (
    <div className={headerStyles.header}>
      {/* Mobile header menu */}
      <div className={headerStyles.menuWrapper}>
        {/* Hamburger menu */}
        <div className={headerStyles.buttonWrapper} onClick={toggleMenu}>
          <Hamburger
            isMenuOpen={isMenuOpen}
            isLoggedIn={isLoggedIn}
            isLoginOpen={isLoginOpen}
          />
        </div>
        {/*F:P logo*/}
        <div className={headerStyles.buttonWrapper}>
          <FPLogo anythingOpen={isAnythingOpen} />
        </div>
        {/* Login button */}
        <div className={headerStyles.buttonWrapper} onClick={toggleLogin}>
          <MemberArea
            isMenuOpen={isMenuOpen}
            isLoggedIn={isLoggedIn}
            isAdmin={!!isAdmin}
          />
        </div>
      </div>
    </div>
  )
}

export default HeaderMobile
