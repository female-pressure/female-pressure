import { connection } from "next/server"
import type { Metadata } from "next"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { codeLinkRows } from "@/db/models/brokenLinksModel"
import { auth } from "@/lib/auth-server"
import { hasAdminLevel } from "@/lib/adminAccess"
import CodeLinkManager from "./CodeLinkManager"

export const metadata: Metadata = GenerateMetaData({
  title: "code links",
  description: "links written into the app's own code, from the last scan",
})

// reached from the overview tile, not the menu; the info-area layout already
// guards the whole section at approval level
export default async function AdminCodeLinksPage() {
  await connection()
  const [rows, session] = await Promise.all([codeLinkRows(), auth()])
  // the second tab is for whoever can commit; greyed out, not hidden, so
  // marking broken visibly hands the link on
  const isSuperadmin = hasAdminLevel(session?.user?.role, "superadmin")

  return (
    <>
      <ScrollToTopOnMount />
      <h1>code links</h1>
      <CodeLinkManager rows={rows} isSuperadmin={isSuperadmin} />
    </>
  )
}
