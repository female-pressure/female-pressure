"use client"

import type AdminLevel from "@/interfaces/AdminLevel"

import React from "react"
import { useSession } from "@/lib/auth-client"
import { usePathname } from "next/navigation"

import AdminHeaderDesktop from "./desktop/AdminHeaderDesktop"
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
          admin-vs-regular stays in JS: it depends on auth + route, not viewport */}
      <div className={styles.desktopOnly}>
        {isAdmin && isAdminRoute ? (
          <AdminHeaderDesktop
            isLoggedIn={isLoggedIn}
            isLoading={isLoading}
            isAdmin={isAdmin}
            adminLevel={data?.user?.role as AdminLevel}
          />
        ) : (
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
