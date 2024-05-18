"use client"

import { useState, useEffect } from "react"
import HeaderDesktop from "./desktop/HeaderDesktop"
import HeaderMobile from "./mobile/HeaderMobile"

const HeaderContainer: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false)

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

  return isMobile ? <HeaderMobile /> : <HeaderDesktop />
}

export default HeaderContainer
