import { connection } from "next/server"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { categoryItems, linksAdminItems } from "@/db/models/linksModel"
import EditLinksManager from "./EditLinksManager"

export const metadata: Metadata = GenerateMetaData({
  title: "edit links",
  description: "edit links page",
})

export default async function AdminEditPagesLinksPage() {
  await connection()
  const [links, categories] = await Promise.all([
    linksAdminItems(),
    categoryItems(),
  ])

  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit links</h1>
      <EditLinksManager links={links} categories={categories} />
    </>
  )
}
