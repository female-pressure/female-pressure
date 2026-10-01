"use client"

import React from "react"
import { useSession } from "@/lib/auth-client"
import { usePathname } from "next/navigation"

import HeaderDesktop from "./desktop/HeaderDesktop"
import HeaderMobile from "./mobile/HeaderMobile"
import styles from "./Header.module.scss"

const Header = () => {
  const { data, status } = useSession()
  const pathname = usePathname()

  const isLoggedIn = status === "authenticated"
  const isLoading = status === "loading"
  const isAdmin = !!data?.user?.isAdmin
  const isAdminRoute = pathname.startsWith("/admin")

  return (
    <>
      {/* shown at $tablet and below, by css only */}
      <div className={styles.mobileOnly}>
        <HeaderMobile
          isLoggedIn={isLoggedIn}
          isAdmin={isAdmin}
          isLoading={isLoading}
        />
      </div>

      {/* shown above $tablet, by css only. on admin routes the admin layout
          renders its own header from the real session, so this one stays out,
          also while loading, or it paints first and is replaced. the forbidden
          page has no header of its own, so for a non-admin it still renders */}
      <div className={styles.desktopOnly}>
        {isAdminRoute && (isLoading || isAdmin || !isLoggedIn) ? null : (
          <HeaderDesktop
            isLoggedIn={isLoggedIn}
            isLoading={isLoading}
            isAdmin={isAdmin}
          />
        )}
      </div>
    </>
  )
}

export default Header
