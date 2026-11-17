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

      {/* shown above $tablet, by css only. admin routes bring their own,
          from the server session, so none waits for the client one */}
      <div className={styles.desktopOnly}>
        {isAdminRoute ? null : (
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
