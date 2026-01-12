"use client"

import React, { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { usePathname } from "next/navigation"

import AdminHeaderDesktop from "./desktop/AdminHeaderDesktop"
import HeaderDesktop from "./desktop/HeaderDesktop"
import HeaderMobile from "./mobile/HeaderMobile"
import type { AdminLevel } from "@/interfaces/AdminLevel"

// MIGRATED: Removed export const dynamic = 'force-dynamic' (incompatible with Cache Components)
const mobileBreakpoint = 880

const Header: React.FC = () => {
  const [isMobile, setIsMobile] = useState<boolean | undefined>(undefined)
  const { data, status } = useSession()
  const pathname = usePathname()
  const isLoggedIn = status === "authenticated"
  const isAdmin =
    data?.user?.role === "admin" || data?.user?.role === "superadmin"
  const isAdminRoute = pathname.startsWith("/member/admin")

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

  // Don't render anything until we know if mobile or desktop
  if (isMobile === undefined) return null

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
          adminStatus={data?.user?.role as AdminLevel}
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
