import { connection } from "next/server"
import { forbidden } from "next/navigation"
import AdminHeaderDesktop from "@/components/header/desktop/AdminHeaderDesktop"
import { auth } from "@/lib/auth-server"

import styles from "./admin.module.scss"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  await connection()

  const session = await auth()
  const isLoggedIn = !!session?.user
  const isAdmin = !!session?.user?.isAdmin

  if (!isAdmin) {
    forbidden()
    return
  }

  const role = session.user.role
  return (
    <div className={styles.adminLayout}>
      <AdminHeaderDesktop
        isLoggedIn={isLoggedIn}
        isLoading={false}
        isAdmin={isAdmin}
        role={role}
      />
      <main>{children}</main>
    </div>
  )
}
