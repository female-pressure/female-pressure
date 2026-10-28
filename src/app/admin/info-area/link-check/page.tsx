import { connection } from "next/server"
import type { Metadata } from "next"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { linkCheckRows, getStatusNotes } from "@/db/models/linkChecksModel"
import { getMediaDomains } from "@/db/models/mediaModel"
import { auth } from "@/lib/auth-server"
import { hasAdminLevel, ADMIN_SECTION_MIN_LEVEL } from "@/lib/adminAccess"
import LinkCheckManager from "./LinkCheckManager"

export const metadata: Metadata = GenerateMetaData({
  title: "link check",
  description: "checked links that still need a decision",
})

// reached from the overview tile, not the menu; the info-area layout already
// guards the whole section at approval level
export default async function AdminLinkCheckPage() {
  await connection()
  const [rows, session, mediaDomains, statusNotes] = await Promise.all([
    linkCheckRows(),
    auth(),
    getMediaDomains(),
    getStatusNotes(),
  ])
  // applying a redirect writes into press, links, podcasts, events and
  // projects, so it takes the level of the forms that edit them
  const canApplyRedirects = hasAdminLevel(
    session?.user?.role,
    ADMIN_SECTION_MIN_LEVEL["edit-pages"]
  )

  const isSuperadmin = hasAdminLevel(session?.user?.role, "superadmin")

  return (
    <>
      <ScrollToTopOnMount />
      <h1>link check</h1>
      <LinkCheckManager
        mediaDomains={mediaDomains}
        statusNotes={statusNotes}
        rows={rows}
        canApplyRedirects={canApplyRedirects}
        isSuperadmin={isSuperadmin}
      />
    </>
  )
}
