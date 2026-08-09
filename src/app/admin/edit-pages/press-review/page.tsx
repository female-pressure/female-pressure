import { connection } from "next/server"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { pressReviewItems } from "@/db/models/pressReviewModel"
import { getCountries } from "@/db/models/geoModel"
import EditPressReviewManager from "./EditPressReviewManager"

export const metadata: Metadata = GenerateMetaData({
  title: "admin press review",
  description: "edit press review page",
})

export default async function AdminEditPagesPressReviewPage() {
  await connection()
  const [items, countries] = await Promise.all([
    pressReviewItems(),
    getCountries(),
  ])

  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit press review</h1>
      <EditPressReviewManager items={items} countries={countries} />
    </>
  )
}
