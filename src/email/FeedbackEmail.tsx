import type Email from "@/interfaces/Email"
import footer from "./footer"

interface FeedbackData {
  name: string
  email: string
  subject: string
  message: string
}

const FeedbackEmail = (feedbackData: FeedbackData): Email => ({
  subject: `feedback: ${feedbackData.subject}`,
  body: `new feedback submission from femalepressure.net

from: ${feedbackData.name} (${feedbackData.email})
subject: ${feedbackData.subject}

message:
${feedbackData.message}

---
sent via the feedback form on femalepressure.net`,
  footer,
})

export default FeedbackEmail
