import { NextResponse, NextRequest } from "next/server"
import { sendMail } from "@/lib/email"
import FeedbackEmail from "@/email/FeedbackEmail"
import { logError } from "@/lib/log"
import { feedbackFormSchema } from "@/lib/validation/schemas"
import { fromZodError } from "@/lib/validation"
import { isRateLimited } from "@/lib/rateLimit"
import { tooManyAttemptsError } from "@/lib/validation/errorMessages"

export async function POST(req: NextRequest) {
  if (isRateLimited(req.headers, "feedback")) {
    return NextResponse.json({ error: tooManyAttemptsError }, { status: 429 })
  }

  try {
    const body = await req.json()

    // honeypot filled: report success, send nothing
    if (typeof body?.website === "string" && body.website !== "") {
      return NextResponse.json({ success: true })
    }

    const parsed = feedbackFormSchema.safeParse(body)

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
    logError("Error processing feedback:", error)
    return NextResponse.json(
      { error: "failed to send feedback" },
      { status: 500 }
    )
  }
}
