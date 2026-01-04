import { connection } from "next/server"
import { forbidden } from "next/navigation"

import { auth } from "@/app/auth"

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  //
  await connection()

  const session = await auth()
  const role = session?.user?.role

  if (!session?.user || (role !== "admin" && role !== "superadmin")) {
    forbidden()
  }

  return children
}


