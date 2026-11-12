import { Suspense } from "react"
import { connection } from "next/server"
import { forbidden, redirect } from "next/navigation"
import AdminHeaderDesktop from "@/components/header/desktop/AdminHeaderDesktop"
import headerStyles from "@/components/header/Header.module.scss"
import { auth, requestedPath } from "@/lib/auth-server"
import { endedSessionLoginUrl } from "@/lib/returnPath"

import styles from "./admin.module.scss"

// static on purpose: the gradient cover must be in the prerendered shell or the
// gradient flashes; session parts (access check too) stream in inside the boundary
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

  if (!session?.user?.memberId) {
    redirect(endedSessionLoginUrl(await requestedPath()))
  }

  // logged in, but not an admin: this one really is forbidden
  if (!session.user.isAdmin) {
    forbidden()
    return
  }

  const role = session.user.role
  return (
    <>
      <div className={headerStyles.desktopOnly}>
        <AdminHeaderDesktop
          isLoggedIn={true}
          isLoading={false}
          isAdmin={true}
          role={role}
        />
      </div>
      <div id="admin-content" tabIndex={-1} className={styles.adminContent}>
        {children}
      </div>
    </>
  )
}
