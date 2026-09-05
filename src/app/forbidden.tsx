import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import { connection } from "next/server"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import AdminHeaderDesktop from "@/components/header/desktop/AdminHeaderDesktop"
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

  return (
    <>
      <ScrollToTopOnMount />

      {/* the root header stays out of the way on admin routes (see Header.tsx)
          and this page replaces the admin layout, so an admin whose level is
          too low for a section would otherwise be left with no header at all */}
      {isAdmin && (
        <AdminHeaderDesktop
          isLoggedIn
          isLoading={false}
          isAdmin
          role={session?.user?.role ?? null}
        />
      )}

      <section>
        <h1 className={styles.heading}>access restricted</h1>

        <p>you don't have permission to access this page.</p>
      </section>
    </>
  )
}
