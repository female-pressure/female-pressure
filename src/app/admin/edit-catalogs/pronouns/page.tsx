import { connection } from "next/server"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { getPronounsWithCounts } from "@/db/models/pronounsCatalogModel"
import PronounsManager from "./PronounsManager"

export const metadata: Metadata = GenerateMetaData({
  title: "edit pronouns",
  description: "edit pronouns catalog",
})

export default async function AdminEditCatalogsPronounsPage() {
  await connection()
  const pronouns = await getPronounsWithCounts()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit pronouns</h1>
      <PronounsManager pronouns={pronouns} />
    </>
  )
}
