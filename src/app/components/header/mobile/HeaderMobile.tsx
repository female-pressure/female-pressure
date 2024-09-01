"use client"

import React from "react"
import { useContext, useState, useEffect } from "react"
import { useAuthentication } from "@/context/authentication"

import Hamburger from "./Hamburger"
import MemberArea from "../../member/MemberArea"

import type User from "@/interfaces/User"

import FPLogo from "./FPLogo"
import headerStyles from "./HeaderMobile.module.scss"
import "../../../styles/variable.module.sass"

const HeaderMobile = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const isAnythingOpen = isMenuOpen || isLoginOpen
  const { authentication } = useAuthentication()
  const isLoggedIn = !!authentication
  const isAdmin =
    !!authentication && authentication.user.adminStatus === "admin"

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
            isAdmin={isAdmin}
          />
        </div>
      </div>
    </div>
  )
}

export default HeaderMobile
