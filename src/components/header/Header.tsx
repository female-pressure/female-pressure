"use client"

import React, { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { usePathname } from "next/navigation"

import AdminHeaderDesktop from "./desktop/AdminHeaderDesktop"
import HeaderDesktop from "./desktop/HeaderDesktop"
import HeaderMobile from "./mobile/HeaderMobile"

// MIGRATED: Removed export const dynamic = 'force-dynamic' (incompatible with Cache Components)
const mobileBreakpoint = 880

const Header: React.FC = () => {
  const [isMobile, setIsMobile] = useState<boolean | undefined>(undefined)
  const [forceAdminCookie, setForceAdminCookie] = useState(false)
  const { data, status } = useSession()
  const pathname = usePathname()
  const isLoggedIn = status === "authenticated"
  const isAdmin =
    data?.user?.role === "admin" || data?.user?.role === "superadmin"
  const forceAdminForTesting =
    process.env.NODE_ENV !== "production" &&
    process.env.NEXT_PUBLIC_FORCE_ADMIN_HEADER === "true"
  const effectiveIsAdmin = isAdmin || forceAdminForTesting || forceAdminCookie
  const isAdminRoute = pathname.startsWith("/member/admin")

  useEffect(() => {
    const readForceAdminCookie = () => {
      setForceAdminCookie(
        document.cookie
          .split("; ")
          .some((c) => c.startsWith("fp_force_admin=true"))
      )
    }

    const handleResize = () => {
      setIsMobile(window.innerWidth <= mobileBreakpoint)
    }

    handleResize()
    readForceAdminCookie()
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
      isAdmin={effectiveIsAdmin}
      isLoading={status === "loading"}
    />
  ) : (
    <>
      {effectiveIsAdmin && isAdminRoute ? (
        <AdminHeaderDesktop
          isLoggedIn={isLoggedIn}
          isAdmin={effectiveIsAdmin}
          isLoading={status === "loading"}
        />
      ) : (
        <HeaderDesktop
          isLoggedIn={isLoggedIn}
          isAdmin={effectiveIsAdmin}
          isLoading={status === "loading"}
        />
      )}
    </>
  )
}

export default Header
