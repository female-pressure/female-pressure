import { connection } from "next/server"
import type { Metadata } from "next"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import {
  staticLinkRows,
  staticLinksLoaded,
  getStatusNotes,
} from "@/db/models/linkChecksModel"
import { getMediaDomains } from "@/db/models/mediaModel"
import { auth } from "@/lib/auth-server"
import { hasAdminLevel } from "@/lib/adminAccess"
import StaticLinkManager from "./StaticLinkManager"

export const metadata: Metadata = GenerateMetaData({
  title: "static links",
  description: "links written into the app's own code, from the last check",
})

// reached from the overview tile, not the menu; the info-area layout already
// guards the whole section at approval level
export default async function AdminStaticLinksPage() {
  await connection()
  const [rows, loaded, session, mediaDomains, statusNotes] = await Promise.all([
    staticLinkRows(),
    staticLinksLoaded(),
    auth(),
    getMediaDomains(),
    getStatusNotes(),
  ])
  // "fixed in code" is for whoever can commit; the others may suggest a new link
  const isSuperadmin = hasAdminLevel(session?.user?.role, "superadmin")

  return (
    <>
      <ScrollToTopOnMount />
      <h1>static links</h1>
      <StaticLinkManager
        rows={rows}
        loaded={loaded}
        isSuperadmin={isSuperadmin}
        mediaDomains={mediaDomains}
        statusNotes={statusNotes}
      />
    </>
  )
}
