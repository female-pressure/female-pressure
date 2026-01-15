import { connection } from "next/server"
import { forbidden } from "next/navigation"
import AdminHeaderDesktop from "@/components/header/desktop/AdminHeaderDesktop"
import { auth } from "@/app/auth"
import type { AdminLevel } from "@/interfaces/AdminLevel"

import styles from "./admin.module.scss"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  await connection()

  const session = await auth()
  const adminStatus = session?.user?.role as AdminLevel

  if (
    !session?.user ||
    !["approval", "admin", "superadmin"].includes(adminStatus || "")
  ) {
    forbidden()
  }

  const isAdmin = !!adminStatus
  const isLoggedIn = !!session?.user

  return (
    <div className={styles.adminLayout}>
      <AdminHeaderDesktop
        isLoggedIn={isLoggedIn}
        isLoading={false}
        isAdmin={isAdmin}
        adminStatus={adminStatus!}
      />
      <main>{children}</main>
    </div>
  )
}
