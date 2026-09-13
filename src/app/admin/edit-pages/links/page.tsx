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

// ?term= seeds the search box, so the link check page can send an admin
// straight to the catalog entry a broken link sits on
type Props = {
  searchParams: Promise<{ term?: string }>
}

export default async function AdminEditPagesLinksPage({ searchParams }: Props) {
  await connection()
  const { term } = await searchParams
  const [links, categories] = await Promise.all([
    linksAdminItems(),
    categoryItems(),
  ])

  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit links</h1>
      <EditLinksManager
        key={term ?? ""}
        links={links}
        categories={categories}
        initialSearchTerm={term ?? ""}
      />
    </>
  )
}
