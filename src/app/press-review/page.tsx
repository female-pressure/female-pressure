import { connection } from "next/server"
import { pressReviewItems } from "@/db/models/pressReviewModel"
import PressReviewClient from "./PressReviewClient"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "press review",
  description:
    "press review page with links to articles and features about female:pressure and our projects.",
})

const PressReviewPage = async () => {
  await connection()
  const items = await pressReviewItems()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>press review</h1>
      <div className="contentWidth">
        {items.length === 0 ? (
          <div>no press review items found.</div>
        ) : (
          <PressReviewClient items={items} />
        )}
      </div>
    </>
  )
}

export default PressReviewPage
