import { PressReviewData } from "./pressReviewData"
import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const dynamic = "force-dynamic"

export const metadata: Metadata = GenerateMetaData({
  title: "press review",
  description:
    "press review page with links to articles and features about female:pressure and our projects.",
})

const PressReviewPage = async () => {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>press review</h1>
      <PressReviewData />
    </>
  )
}

export default PressReviewPage
