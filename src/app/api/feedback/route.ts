"use server"

import { NextResponse, NextRequest } from "next/server"
import { sendMail } from "@/lib/email"
import FeedbackEmail from "@/email/FeedbackEmail"

interface FeedbackData {
  name: string
  email: string
  subject: string
  message: string
}

function validateFeedbackData(data: unknown): {
  isValid: boolean
  errors: { [key: string]: string }
} {
  const errors: { [key: string]: string } = {}

  const feedbackData = data as Record<string, unknown>

  if (
    !feedbackData?.name ||
    typeof feedbackData.name !== "string" ||
    !feedbackData.name.trim()
  ) {
    errors.name = "please enter your name."
  }

  if (
    !feedbackData?.email ||
    typeof feedbackData.email !== "string" ||
    !feedbackData.email.trim()
  ) {
    errors.email = "please enter your email address."
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(feedbackData.email)) {
    errors.email = "please enter a valid email address."
  }

  if (
    !feedbackData?.subject ||
    typeof feedbackData.subject !== "string" ||
    !feedbackData.subject.trim()
  ) {
    errors.subject = "please enter a subject."
  }

  if (
    !feedbackData?.message ||
    typeof feedbackData.message !== "string" ||
    !feedbackData.message.trim()
  ) {
    errors.message = "please enter your message."
  } else if (feedbackData.message.trim().length < 10) {
    errors.message = "please enter a message with at least 10 characters."
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export async function POST(req: NextRequest) {
  try {
    const data: FeedbackData = await req.json()

    const validation = validateFeedbackData(data)

    if (!validation.isValid) {
      return NextResponse.json({ errors: validation.errors }, { status: 400 })
    }

    const feedbackEmail = FeedbackEmail({
      name: data.name.trim(),
      email: data.email.trim(),
      subject: data.subject.trim(),
      message: data.message.trim(),
    })

    const feedbackRecipient =
      process.env.FEEDBACK_EMAIL || "info@femalepressure.net"

    await sendMail(feedbackRecipient, feedbackEmail)

    return NextResponse.json({ success: true })
  } catch (error) {
    // Log error for debugging
    // eslint-disable-next-line no-console
    console.error("Error processing feedback:", error)
    return NextResponse.json(
      { error: "failed to send feedback" },
      { status: 500 }
    )
  }
}
