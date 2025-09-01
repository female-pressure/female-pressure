import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import FeedbackForm from "./feedbackForm"

import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata = GenerateMetaData({
  title: "feedback",
  description: "send us feedback or a message via this form.",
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
