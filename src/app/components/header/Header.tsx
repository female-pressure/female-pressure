"use client"

import type { Authentication } from "@/interfaces/Authentication"

import React, { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import HeaderDesktop from "./desktop/HeaderDesktop"
import HeaderMobile from "./mobile/HeaderMobile"
import { AuthenticationContext } from "@/context/authentication"

export const dynamic = "force-dynamic"

const mobileBreakpoint = 880

const Header: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false)

  const { data, status } = useSession()
  const isLoggedIn = status === "authenticated"
  const isAdmin = data ? data.user.adminStatus === "admin" : false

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

  return isMobile ? (
    <HeaderMobile isLoggedIn={isLoggedIn} isAdmin={isAdmin} />
  ) : (
    <HeaderDesktop isLoggedIn={isLoggedIn} isAdmin={isAdmin} />
  )
}

export default Header
