import { connection } from "next/server"
import type { Metadata } from "next"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { memberLinkCheckRows } from "@/db/models/memberLinkCheckModel"
import { auth } from "@/lib/auth-server"
import { hasAdminLevel } from "@/lib/adminAccess"
import MemberLinkCheckManager from "./MemberLinkCheckManager"

export const metadata: Metadata = GenerateMetaData({
  title: "member link check",
  description:
    "member profile links from the last scan that still need a decision",
})

// reached from the overview tile, not the menu; the info-area layout guards it
// at approval level, and each action checks its own
export default async function AdminMemberLinkCheckPage() {
  await connection()
  const [rows, session] = await Promise.all([memberLinkCheckRows(), auth()])
  // superadmins may apply any redirect and open the member in admin members,
  // where a link is replaced, removed or reordered
  const isSuperadmin = hasAdminLevel(session?.user?.role, "superadmin")

  return (
    <>
      <ScrollToTopOnMount />
      <h1>member link check</h1>
      <MemberLinkCheckManager rows={rows} isSuperadmin={isSuperadmin} />
    </>
  )
}
