import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import { connection } from "next/server"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import AdminHeaderDesktop from "@/components/header/desktop/AdminHeaderDesktop"
import Footer from "@/components/footer/Footer"
import { auth } from "@/lib/auth-server"

import styles from "./forbidden.module.scss"

export const metadata: Metadata = GenerateMetaData({
  title: "Forbidden",
  description: "",
})

export default async function ForbiddenPage() {
  await connection()

  const session = await auth()
  const isAdmin = !!session?.user?.isAdmin

  // the heading takes the admin tint only in the admin face; the public one
  // keeps the site's normal h1 colour
  const message = (
    <>
      <h1 className={isAdmin ? styles.heading : undefined}>
        access restricted
      </h1>

      <p>you don't have permission to access this page.</p>
    </>
  )

  // the page has two faces. an admin got here from the admin area — a section
  // above their level — so it keeps that look: the admin header (the root header
  // stays out of the way on admin routes, and this page replaces the admin
  // layout, so without this there would be none), no footer, plain background.
  // anyone else was never in the admin area and gets the public look
  return (
    <>
      <ScrollToTopOnMount />

      {isAdmin && (
        <AdminHeaderDesktop
          isLoggedIn
          isLoading={false}
          isAdmin
          role={session?.user?.role ?? null}
        />
      )}

      {isAdmin ? (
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
