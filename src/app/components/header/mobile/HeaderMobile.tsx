"use client"

import React, { useEffect, useState, memo } from "react"

import Hamburger from "./Hamburger"
import MemberArea from "../../member/MemberArea"

import FPLogo from "./FPLogo"
import headerStyles from "./HeaderMobile.module.scss"
import "../../../styles/variables.module.scss"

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
  const [isMemberAreaOpen, setIsMemberAreaOpen] = useState(false)

  const handleCloseMenu = () => {
    setIsMenuOpen(false)
  }

  const toggleHamburger = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const toggleMember = () => {
    setIsMemberAreaOpen(!isMemberAreaOpen)
  }

  useEffect(() => {
    // make sure both cannot be open at the same time
    if (isMenuOpen) {
      setIsMemberAreaOpen(false)
    }
    if (isMemberAreaOpen) {
      setIsMenuOpen(false)
    }
  }, [isMenuOpen, isMemberAreaOpen])

  return (
    <div className={headerStyles.header}>
      {/* Mobile header menu */}
      <div className={headerStyles.menuWrapper}>
        {/* Hamburger menu */}
        <div className={headerStyles.buttonWrapper} onClick={toggleHamburger}>
          <Hamburger
            isMenuOpen={isMenuOpen}
            isLoggedIn={isLoggedIn}
            isLoginOpen={isMemberAreaOpen}
            onCloseMenu={handleCloseMenu}
          />
        </div>
        {/*F:P logo*/}
        <div className={headerStyles.buttonWrapper}>
          <FPLogo anythingOpen={isMenuOpen || isMemberAreaOpen} />
        </div>
        {/* Login button */}
        <div className={headerStyles.buttonWrapper} onClick={toggleMember}>
          <MemberArea
            hideMenuItem={isMenuOpen}
            isLoggedIn={isLoggedIn}
            isAdmin={!!isAdmin}
            clickMenuItem={toggleMember}
            profileUrl={profileUrl}
            isOpen={isMemberAreaOpen}
            setOpen={setIsMemberAreaOpen}
          />
        </div>
      </div>
    </div>
  )
})

export default HeaderMobile
