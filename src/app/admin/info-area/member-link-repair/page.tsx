import { connection } from "next/server"
import type { Metadata } from "next"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { memberLinkRepairRows } from "@/db/models/memberLinkCheckModel"
import { getStatusNotes } from "@/db/models/linkChecksModel"
import { getMediaDomains } from "@/db/models/mediaModel"
import { auth } from "@/lib/auth-server"
import { hasAdminLevel } from "@/lib/adminAccess"
import MemberLinkRepairManager from "./MemberLinkRepairManager"

export const metadata: Metadata = GenerateMetaData({
  title: "member profiles to fix",
  description:
    "member profiles whose links need a superadmin: nothing working, or marked broken",
})

export default async function AdminMemberLinkRepairPage() {
  await connection()
  const [rows, session, mediaDomains, statusNotes] = await Promise.all([
    memberLinkRepairRows(),
    auth(),
    getMediaDomains(),
    getStatusNotes(),
  ])
  const isSuperadmin = hasAdminLevel(session?.user?.role, "superadmin")

  return (
    <>
      <ScrollToTopOnMount />
      <h1>member profiles to fix</h1>
      <MemberLinkRepairManager
        mediaDomains={mediaDomains}
        statusNotes={statusNotes}
        rows={rows}
        isSuperadmin={isSuperadmin}
      />
    </>
  )
}
