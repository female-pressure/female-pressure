import { connection } from "next/server"
import type { Metadata } from "next"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { linkCheckRows } from "@/db/models/brokenLinksModel"
import { auth } from "@/lib/auth-server"
import { hasAdminLevel, ADMIN_SECTION_MIN_LEVEL } from "@/lib/adminAccess"
import LinkCheckManager from "./LinkCheckManager"

export const metadata: Metadata = GenerateMetaData({
  title: "link check",
  description: "links from the last scan that still need a decision",
})

// reached from the tile on the admin overview, not from the menu. the info-area
// layout already guards the whole section at approval level.
export default async function AdminLinkCheckPage() {
  await connection()
  const [rows, session] = await Promise.all([linkCheckRows(), auth()])
  // applying a redirect writes into press, links, podcasts, events and
  // projects, so it takes the level of the forms that edit them
  const canApplyRedirects = hasAdminLevel(
    session?.user?.role,
    ADMIN_SECTION_MIN_LEVEL["edit-pages"]
  )

  return (
    <>
      <ScrollToTopOnMount />
      <h1>link check</h1>
      <LinkCheckManager rows={rows} canApplyRedirects={canApplyRedirects} />
    </>
  )
}
