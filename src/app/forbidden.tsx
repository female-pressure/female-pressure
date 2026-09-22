import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import { connection } from "next/server"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import AdminHeaderDesktop from "@/components/header/desktop/AdminHeaderDesktop"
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

  // the admin look belongs to the admin area, so the route decides and the role
  // confirms: on the role alone a non-admin got the admin header on /admin, and
  // an admin got it on member pages
  const adminFace = !!path?.startsWith("/admin") && session.user.isAdmin

  // the heading takes the admin tint only in the admin face; the public one
  // keeps the site's normal h1 colour
  const message = (
    <>
      <h1 className={adminFace ? styles.heading : undefined}>
        access restricted
      </h1>

      <p>you are not authorized to access this page.</p>
    </>
  )

  // two faces: an admin refused inside the admin area keeps that look — admin
  // header [this page replaces the admin layout, and the root header stays out
  // of the way on admin routes, so otherwise there would be none], no footer,
  // plain background. everyone else, an admin refused elsewhere included, gets
  // the public look
  return (
    <>
      <ScrollToTopOnMount />

      {adminFace && (
        <AdminHeaderDesktop
          isLoggedIn
          isLoading={false}
          isAdmin
          role={session?.user?.role ?? null}
        />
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
