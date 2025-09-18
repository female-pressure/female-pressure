import { PressReviewData } from "./pressReviewData"
import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const dynamic = "force-dynamic"

export const metadata = GenerateMetaData({
  title: "press review",
  description: "NEEDED",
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
