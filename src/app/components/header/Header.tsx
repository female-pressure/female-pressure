"use client"

import type { Authentication } from "@/interfaces/Authentication"

import React, { useState, useEffect } from "react"
import HeaderDesktop from "./desktop/HeaderDesktop"
import HeaderMobile from "./mobile/HeaderMobile"
import { AuthenticationContext } from "@/context/authentication"
import AuthenticationProvider from "../AuthenticationProvider"

export const dynamic = "force-dynamic"

const mobileBreakpoint = 880

const Header: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false)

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

  return (
    <AuthenticationProvider>
      {isMobile ? <HeaderMobile /> : <HeaderDesktop />}
    </AuthenticationProvider>
  )
}

export default Header
