import { connection } from "next/server"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { pressReviewItems } from "@/db/models/pressReviewModel"
import { getCountries } from "@/db/models/geoModel"
import EditPressReviewManager from "./EditPressReviewManager"
import { getMediaDomains } from "@/db/models/mediaModel"

export const metadata: Metadata = GenerateMetaData({
  title: "edit press review",
  description: "edit press review page",
})

// ?term= seeds the search box, so the link check page can send an admin
// straight to the article a broken link sits on
type Props = {
  searchParams: Promise<{ term?: string }>
}

export default async function AdminEditPagesPressReviewPage({
  searchParams,
}: Props) {
  await connection()
  const { term } = await searchParams
  const [items, countries, mediaDomains] = await Promise.all([
    pressReviewItems({ withVersion: true }),
    getCountries(),
    getMediaDomains(),
  ])

  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit press review</h1>
      <EditPressReviewManager
        key={term ?? ""}
        items={items}
        countries={countries}
        initialSearchTerm={term ?? ""}
        mediaDomains={mediaDomains}
      />
    </>
  )
}
