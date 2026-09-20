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

// reached from the tile on the admin overview, not from the menu. the info-area
// layout guards the page at approval level; what each admin may do on it is
// decided per action.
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
