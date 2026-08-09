import { connection } from "next/server"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { categoryItemsWithCounts } from "@/db/models/linksModel"
import LinkCategoriesManager from "./LinkCategoriesManager"

export const metadata: Metadata = GenerateMetaData({
  title: "edit link categories",
  description: "edit link categories catalog",
})

export default async function AdminEditCatalogsLinkCategoriesPage() {
  await connection()
  const categories = await categoryItemsWithCounts()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit link categories</h1>
      <LinkCategoriesManager categories={categories} />
    </>
  )
}
