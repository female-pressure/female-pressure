import type Email from "@/interfaces/Email"
import type { FeedbackData } from "@/lib/validation/schemas"

const FeedbackEmail = (feedbackData: FeedbackData): Email => ({
  subject: `feedback: ${feedbackData.subject}`,
  body: `new feedback submission from femalepressure.net

from: ${feedbackData.name} (${feedbackData.email})
subject: ${feedbackData.subject}

message:
${feedbackData.message}

---
sent via the feedback form on femalepressure.net`,
  replyTo: feedbackData.email,
})

export default FeedbackEmail
