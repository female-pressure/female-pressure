import { Suspense } from "react"
import { connection } from "next/server"
import { forbidden, redirect } from "next/navigation"
import AdminHeaderDesktop from "@/components/header/desktop/AdminHeaderDesktop"
import { auth, requestedPath } from "@/lib/auth-server"
import { endedSessionLoginUrl } from "@/lib/returnPath"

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
      <AdminHeaderDesktop
        isLoggedIn={true}
        isLoading={false}
        isAdmin={true}
        role={role}
      />
      <main>{children}</main>
    </>
  )
}
