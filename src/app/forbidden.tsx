import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import { connection } from "next/server"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import AdminHeaderDesktop from "@/components/header/desktop/AdminHeaderDesktop"
import HeaderDesktop from "@/components/header/desktop/HeaderDesktop"
import headerStyles from "@/components/header/Header.module.scss"
import Footer from "@/components/footer/Footer"
import { redirect } from "next/navigation"
import { auth, requestedPath } from "@/lib/auth-server"
import { endedSessionLoginUrl } from "@/lib/returnPath"

import styles from "./forbidden.module.scss"

export const metadata: Metadata = GenerateMetaData({
  title: "Forbidden",
  description: "",
})

export default async function ForbiddenPage() {
  await connection()

  const path = await requestedPath()
  const session = await auth()

  // no session is not a permissions problem: the guards send those to the login
  // page, and this page is reached with a gone session only when one of them
  // raced the ending, so it does the same
  if (!session?.user?.memberId) {
    redirect(endedSessionLoginUrl(path))
  }

  // the route decides the admin look and the role confirms it: by role alone an
  // admin would get it on member pages
  const onAdminRoute = !!path?.startsWith("/admin")
  const adminFace = onAdminRoute && session.user.isAdmin

  const message = (
    <>
      <h1 className={adminFace ? styles.heading : undefined}>
        access restricted
      </h1>

      <p>you are not authorized to access this page.</p>
    </>
  )

  // this page replaces the admin layout, and Header leaves admin routes out, so
  // it brings its own desktop header there: the admin one for an admin
  return (
    <>
      <ScrollToTopOnMount />

      {adminFace && (
        <div className={headerStyles.desktopOnly}>
          <AdminHeaderDesktop
            isLoggedIn
            isLoading={false}
            isAdmin
            role={session?.user?.role ?? null}
          />
        </div>
      )}

      {onAdminRoute && !adminFace && (
        <div className={headerStyles.desktopOnly}>
          <HeaderDesktop isLoggedIn isLoading={false} isAdmin={false} />
        </div>
      )}

      {adminFace ? (
        <section className={styles.adminView}>{message}</section>
      ) : (
        <div className={styles.page}>
          <section>{message}</section>

          <div className={styles.footer}>
            <Footer forAdminRoute />
          </div>
        </div>
      )}
    </>
  )
}
