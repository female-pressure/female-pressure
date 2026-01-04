import { connection } from "next/server"
import { forbidden } from "next/navigation"
import { cookies } from "next/headers"

import { auth } from "@/app/auth"

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  await connection()

  const session = await auth()
  const role = session?.user?.role

  const forceAdminForTesting =
    process.env.NODE_ENV !== "production" &&
    (process.env.NEXT_PUBLIC_FORCE_ADMIN_HEADER === "true" ||
      process.env.FORCE_ADMIN_HEADER === "true")
  const cookieStore = await cookies()
  const forceAdminCookie =
    process.env.NODE_ENV !== "production" &&
    cookieStore.get("fp_force_admin")?.value === "true"

  if (
    !forceAdminForTesting &&
    !forceAdminCookie &&
    (!session?.user || (role !== "admin" && role !== "superadmin"))
  ) {
    forbidden()
  }

  return children
}
