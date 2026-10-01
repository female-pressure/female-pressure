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
      {/* Mobile header — shown at $tablet and below, by CSS only */}
      <div className={styles.mobileOnly}>
        <HeaderMobile
          isLoggedIn={isLoggedIn}
          isAdmin={isAdmin}
          isLoading={isLoading}
        />
      </div>

      {/* Desktop header — shown above $tablet, by CSS only.
          on admin routes the admin layout renders the admin header itself, from
          the real session, so this one stays out of the way — including while
          the session is still loading, or the public header paints first and is
          then replaced. a non-admin lands on the forbidden page, which has no
          header of its own, so there it still renders */}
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
