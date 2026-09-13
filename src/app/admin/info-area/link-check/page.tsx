import { connection } from "next/server"
import type { Metadata } from "next"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { linkCheckRows } from "@/db/models/brokenLinksModel"
import LinkCheckManager from "./LinkCheckManager"

export const metadata: Metadata = GenerateMetaData({
  title: "link check",
  description: "links from the last scan that still need a decision",
})

// reached from the tile on the admin overview, not from the menu. the info-area
// layout already guards the whole section at approval level.
export default async function AdminLinkCheckPage() {
  await connection()
  const rows = await linkCheckRows()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>link check</h1>
      <LinkCheckManager rows={rows} />
    </>
  )
}
