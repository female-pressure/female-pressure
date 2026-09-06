import { Suspense } from "react"
import { connection } from "next/server"
import { forbidden } from "next/navigation"
import AdminHeaderDesktop from "@/components/header/desktop/AdminHeaderDesktop"
import { auth } from "@/lib/auth-server"

import styles from "./admin.module.scss"

// the wrapper is deliberately static: it covers the body gradient (see
// admin.module.scss), and it has to be in the prerendered shell, or the page
// paints the gradient first. everything that needs the session — the access
// check included — sits inside the boundary and streams in after
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className={styles.adminLayout}>
      <Suspense fallback={null}>
        <AdminGate>{children}</AdminGate>
      </Suspense>
    </div>
  )
}

async function AdminGate({ children }: { children: React.ReactNode }) {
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
    <>
      <AdminHeaderDesktop
        isLoggedIn={isLoggedIn}
        isLoading={false}
        isAdmin={isAdmin}
        role={role}
      />
      <main>{children}</main>
    </>
  )
}
