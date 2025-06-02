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
  const [activeMenu, setActiveMenu] = useState<"none" | "hamburger" | "member">(
    "none"
  )

  const toggleHamburger = () => {
    setActiveMenu(activeMenu === "hamburger" ? "none" : "hamburger")
  }

  const toggleMember = () => {
    setActiveMenu(activeMenu === "member" ? "none" : "member")
  }

  return (
    <div className={headerStyles.header}>
      {/* Mobile header menu */}
      <div className={headerStyles.menuWrapper}>
        {/* Hamburger menu */}
        <div className={headerStyles.buttonWrapper} onClick={toggleHamburger}>
          <Hamburger
            isMenuOpen={activeMenu === "hamburger"}
            isLoggedIn={isLoggedIn}
            isLoginOpen={activeMenu === "member"}
          />
        </div>
        {/*F:P logo*/}
        <div className={headerStyles.buttonWrapper}>
          <FPLogo anythingOpen={activeMenu !== "none"} />
        </div>
        {/* Login button */}
        <div className={headerStyles.buttonWrapper} onClick={toggleMember}>
          <MemberArea
            hideMenuItem={activeMenu === "hamburger"}
            isLoggedIn={isLoggedIn}
            isAdmin={!!isAdmin}
            clickMenuItem={toggleMember}
            profileUrl={profileUrl}
            isOpen={activeMenu === "member"}
            setOpen={(open) => setActiveMenu(open ? "member" : "none")}
          />
        </div>
      </div>
    </div>
  )
})

export default HeaderMobile
