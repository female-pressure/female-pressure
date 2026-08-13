import { connection } from "next/server"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { workFieldCatalog } from "@/db/models/fieldsGenresModel"
import WorkFieldsManager from "./WorkFieldsManager"

export const metadata: Metadata = GenerateMetaData({
  title: "edit work fields",
  description: "edit work fields catalog",
})

export default async function AdminEditCatalogsWorkFieldsPage() {
  await connection()
  const categories = await workFieldCatalog()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit work fields</h1>
      <WorkFieldsManager categories={categories} />
    </>
  )
}
