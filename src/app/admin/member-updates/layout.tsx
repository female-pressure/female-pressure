import type { ReactNode } from "react"
import { requireAdminLevel } from "@/lib/auth-server"
import { ADMIN_SECTION_MIN_LEVEL } from "@/lib/adminAccess"

export default async function MemberUpdatesLayout({
  children,
}: {
  children: ReactNode
}) {
  await requireAdminLevel(ADMIN_SECTION_MIN_LEVEL["member-updates"])
  return <>{children}</>
}
