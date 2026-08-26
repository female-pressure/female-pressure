import { connection } from "next/server"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { getMaxCatalogEntries } from "@/db/models/maxCatalogModel"
import MaximumsManager from "./MaximumsManager"

export const metadata: Metadata = GenerateMetaData({
  title: "edit maximums",
  description: "edit maximums catalog",
})

export default async function AdminEditCatalogsMaximumsPage() {
  await connection()
  const entries = await getMaxCatalogEntries()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit maximums</h1>
      <MaximumsManager entries={entries} />
    </>
  )
}
