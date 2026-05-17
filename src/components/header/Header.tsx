"use client"

import type AdminLevel from "@/interfaces/AdminLevel"

import React, { useState, useEffect } from "react"
import { useSession } from "@/lib/auth-client"
import { usePathname } from "next/navigation"

import AdminHeaderDesktop from "./desktop/AdminHeaderDesktop"
import HeaderDesktop from "./desktop/HeaderDesktop"
import HeaderMobile from "./mobile/HeaderMobile"
import headerStyles from "./desktop/HeaderDesktop.module.scss"

// MIGRATED: Removed export const dynamic = 'force-dynamic' (incompatible with Cache Components)
const mobileBreakpoint = 880

const Header = () => {
  const [isMobile, setIsMobile] = useState<boolean | undefined>()
  const { data, status } = useSession()
  const pathname = usePathname()
  const isLoggedIn = status === "authenticated"
  const isAdmin = !!data?.user?.isAdmin
  const isAdminRoute = pathname.startsWith("/admin")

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

  if (isMobile === undefined) {
    return <div className={headerStyles.header} />
  }

  return isMobile ? (
    <HeaderMobile
      isLoggedIn={isLoggedIn}
      isAdmin={isAdmin}
      isLoading={status === "loading"}
    />
  ) : (
    <>
      {isAdmin && isAdminRoute ? (
        <AdminHeaderDesktop
          isLoggedIn={isLoggedIn}
          isLoading={status === "loading"}
          isAdmin={isAdmin}
          adminLevel={data?.user?.role as AdminLevel}
        />
      ) : (
        <HeaderDesktop
          isLoggedIn={isLoggedIn}
          isLoading={status === "loading"}
          isAdmin={isAdmin}
        />
      )}
    </>
  )
}

export default Header
