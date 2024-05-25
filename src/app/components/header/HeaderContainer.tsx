"use client"

import { useState, useEffect } from "react"
import HeaderDesktop from "./desktop/HeaderDesktop"
import HeaderMobile from "./mobile/HeaderMobile"
import User from "@/interfaces/User"

const HeaderContainer: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleKeyDown = (event: KeyboardEvent) => {
    console.log(event)

    if (event.metaKey && event.shiftKey) {
      if (event.key === "k") {
        setIsAdmin((prev) => !prev)
      } else if (event.key === "l") {
        setIsLoggedIn((prev) => !prev)
      }
    }
  }

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 480)
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return isMobile ? (
    <HeaderMobile user={null} isLoggedIn={isLoggedIn} isAdmin={isAdmin} />
  ) : (
    <HeaderDesktop user={null} isLoggedIn={isLoggedIn} isAdmin={isAdmin} />
  )
}

export default HeaderContainer
