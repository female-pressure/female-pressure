"use client"

import React, { useState, useEffect } from "react"
import { useSession } from "next-auth/react"

import HeaderDesktop from "./desktop/HeaderDesktop"
import HeaderMobile from "./mobile/HeaderMobile"

export const dynamic = "force-dynamic"

const mobileBreakpoint = 880

const Header: React.FC = () => {
  const [isMobile, setIsMobile] = useState<boolean | undefined>(undefined)
  const { data, status } = useSession()
  const isLoggedIn = status === "authenticated"
  const isAdmin =
    data?.user?.role === "admin" || data?.user?.role === "superadmin"
  const profileUrl = data?.user ? `p/${data.user.slug}` : ""

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= mobileBreakpoint)
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return isMobile === undefined ? null : isMobile ? (
    <HeaderMobile
      isLoggedIn={isLoggedIn}
      isAdmin={isAdmin}
      profileUrl={profileUrl}
    />
  ) : (
    <HeaderDesktop
      isLoggedIn={isLoggedIn}
      isAdmin={isAdmin}
      profileUrl={profileUrl}
    />
  )
}

export default Header
