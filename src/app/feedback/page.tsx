import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import FeedbackForm from "./feedbackForm"
import type { Metadata } from "next"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "feedback",
  description:
    "contact female:pressure via our feedback form to share your suggestions, report issues, or ask questions.",
})
const FeedbackPage = () => {
  return (
    <>
      <ScrollToTopOnMount />
      <FeedbackForm />
    </>
  )
}
export default FeedbackPage
