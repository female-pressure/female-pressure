"use client"

import React, { useState, memo } from "react"

import Hamburger from "./Hamburger"
import MemberArea from "../../member/MemberArea"

import FPLogo from "./FPLogo"
import headerStyles from "./HeaderMobile.module.scss"
import "../../../styles/variable.module.sass"

interface Props {
  isLoggedIn: boolean
  isAdmin: boolean
  profileUrl: string
}

const HeaderMobile = memo(function HeaderMobile({
  isAdmin,
  isLoggedIn,
  profileUrl,
}: Props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const isAnythingOpen = isMenuOpen || isLoginOpen

  const toggleMenu = () => {
    if (isLoginOpen) {
      setIsLoginOpen(false)
    }
    setIsMenuOpen(!isMenuOpen)
  }

  const toggleLogin = () => {
    if (isMenuOpen) {
      setIsMenuOpen(false)
    }
    setIsLoginOpen(!isLoginOpen)
  }

  const handleHeaderClick = () => {
    if (isLoginOpen || isMenuOpen) {
      setIsLoginOpen(false)
      setIsMenuOpen(false)
    }
  }

  return (
    <div className={headerStyles.header} onClick={handleHeaderClick}>
      {/* Mobile header menu */}
      <div className={headerStyles.menuWrapper}>
        {/* Hamburger menu */}
        <div
          className={headerStyles.buttonWrapper}
          onClick={(e) => {
            e.stopPropagation()
            toggleMenu()
          }}
        >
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
        <div
          className={headerStyles.buttonWrapper}
          onClick={(e) => {
            e.stopPropagation()
            toggleLogin()
          }}
        >
          <MemberArea
            hideMenuItem={isMenuOpen}
            isLoggedIn={isLoggedIn}
            isAdmin={!!isAdmin}
            clickMenuItem={toggleLogin}
            profileUrl={profileUrl}
          />
        </div>
      </div>
    </div>
  )
})

export default HeaderMobile
