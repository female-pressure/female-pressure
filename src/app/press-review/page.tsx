import { connection } from "next/server"
import { PressReviewData } from "./pressReviewData"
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
  return (
    <>
      <ScrollToTopOnMount />
      <h1>press review</h1>
      <PressReviewData />
    </>
  )
}

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default PressReviewPage
