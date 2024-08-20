"use client"

import { useContext, useState, useEffect } from "react"
import HeaderDesktop from "./desktop/HeaderDesktop"
import HeaderMobile from "./mobile/HeaderMobile"
import { SessionContext } from "@/lib/session"
import type User from "@/interfaces/User"

const HeaderContainer: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false)
  const [session, setSession] = useState<User | null>(null)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 880)
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <SessionContext.Provider value={{ session, dispatch: setSession }}>
      {isMobile ? <HeaderMobile /> : <HeaderDesktop />}
    </SessionContext.Provider>
  )
}

export default HeaderContainer
