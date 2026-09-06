import { NextResponse, NextRequest } from "next/server"
import { sendMail } from "@/lib/email"
import FeedbackEmail from "@/email/FeedbackEmail"
import { logError } from "@/lib/log"
import { feedbackFormSchema } from "@/lib/validation/schemas"
import { fromZodError } from "@/lib/validation"

export async function POST(req: NextRequest) {
  try {
    const parsed = feedbackFormSchema.safeParse(await req.json())

    if (!parsed.success) {
      return NextResponse.json(
        { errors: fromZodError(parsed.error) },
        { status: 400 }
      )
    }

    const feedbackEmail = FeedbackEmail(parsed.data)

    const feedbackRecipient =
      process.env.FEEDBACK_EMAIL || "info@femalepressure.net"

    await sendMail(feedbackRecipient, feedbackEmail)

    return NextResponse.json({ success: true })
  } catch (error) {
    // Log error for debugging
    logError("Error processing feedback:", error)
    return NextResponse.json(
      { error: "failed to send feedback" },
      { status: 500 }
    )
  }
}
