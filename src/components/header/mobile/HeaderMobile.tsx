"use client"

import React, { useEffect, useState, memo } from "react"
import Link from "next/link"
import type { Route } from "next"

import Hamburger from "./Hamburger"
import MemberArea from "../../member/MemberArea"

import FPLogo from "./FPLogo"
import headerStyles from "./HeaderMobile.module.scss"

interface Props {
  isLoggedIn: boolean
  isAdmin: boolean
  isLoading: boolean
}

const HeaderMobile = memo(function HeaderMobile({
  isAdmin,
  isLoggedIn,
  isLoading,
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
    // Ensure only one of menu or member area is open at a time
    if (isMenuOpen) {
      setIsMemberAreaOpen(false)
    }
    if (isMemberAreaOpen) {
      setIsMenuOpen(false)
    }
  }, [isMenuOpen, isMemberAreaOpen])

  return (
    <div className={headerStyles.header}>
      <div className={headerStyles.menuWrapper}>
        {isAdmin && !isLoading && (
          <Link
            className={headerStyles.adminPill}
            href={"/member/admin" as Route}
            title="Admin area"
          >
            admin
          </Link>
        )}
        {/* Hamburger menu */}
        <div className={headerStyles.buttonWrapper} onClick={toggleHamburger}>
          <Hamburger
            isMenuOpen={isMenuOpen}
            isLoggedIn={isLoggedIn}
            isLoginOpen={isMemberAreaOpen}
            isAdmin={isAdmin}
            onCloseMenu={handleCloseMenu}
          />
        </div>

        {/* F:P Logo */}
        <div className={headerStyles.buttonWrapper}>
          <FPLogo anythingOpen={isMenuOpen || isMemberAreaOpen} />
        </div>

        {/* Render MemberArea only when session is ready (not loading) */}
        <div className={headerStyles.buttonWrapper} onClick={toggleMember}>
          {!isLoading && (
            <MemberArea
              hideMenuItem={isMenuOpen}
              isLoggedIn={isLoggedIn}
              isAdmin={isAdmin}
              clickMenuItem={toggleMember}
              isOpen={isMemberAreaOpen}
              setOpen={setIsMemberAreaOpen}
            />
          )}
        </div>
      </div>
    </div>
  )
})

export default HeaderMobile
