import { NextRequest, NextResponse } from "next/server"

import footer from "@/email/footer"
import { requireAdminSection } from "@/lib/auth-server"
import { trySendMail } from "@/lib/trySendMail"
import type { DeclineType } from "@/interfaces/models/declinedApplication"
import {
  declineMemberApplication,
  getDuplicateProfile,
} from "@/db/models/memberApplicationModel"
import {
  composeDeclineDuplicateEmail,
  composeDeclinePossibleDuplicateEmail,
} from "@/email/declineEmail"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"
import { declineMessageSchema } from "@/lib/validation/schemas"
import { editLockProblem } from "@/lib/editLock"

type RouteContext = {
  params: Promise<{ memberId: string }>
}

export async function POST(req: NextRequest, context: RouteContext) {
  const { denied, adminMemberId } = await requireAdminSection("join-requests")
  if (denied) {
    return denied
  }
  try {
    const { memberId } = await context.params
    // checked before the application is deleted, so a refused message deletes
    // nothing
    const parsed = declineMessageSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "invalid decline message" },
        { status: 400 }
      )
    }
    const lockProblem = await editLockProblem(memberId, adminMemberId)
    if (lockProblem) {
      return NextResponse.json({ error: lockProblem }, { status: 423 })
    }
    const payload = parsed.data
    // looked up before the application is deleted, so a member gone since the
    // panel loaded deletes nothing
    const profile =
      "duplicateOf" in payload
        ? await getDuplicateProfile(payload.duplicateOf)
        : null
    if ("duplicateOf" in payload && !profile) {
      return NextResponse.json(
        { error: "the linked profile could not be found, nothing was sent" },
        { status: 409 }
      )
    }
    const declineType: DeclineType =
      "duplicateOf" in payload
        ? "duplicate"
        : "intro" in payload
          ? "possible_duplicate"
          : "standard"
    const applicant = await declineMemberApplication(memberId, declineType)
    if (!applicant) {
      return NextResponse.json(
        { error: "join request not found" },
        { status: 404 }
      )
    }

    const subject = "your application to join female:pressure"

    // the duplicate templates send only intro and outro: their links are
    // composed here so they can't be edited away
    const body =
      "duplicateOf" in payload && profile
        ? composeDeclineDuplicateEmail({
            intro: payload.intro,
            outro: payload.outro,
            profile,
          })
        : "intro" in payload
          ? composeDeclinePossibleDuplicateEmail({
              intro: payload.intro,
              outro: payload.outro,
            })
          : payload.message

    const unsentMail = await trySendMail(applicant.email, {
      subject,
      body,
      footer,
    })

    return NextResponse.json({ success: true, unsentMail })
  } catch (e) {
    return NextResponse.json(
      { error: adminErrorMessage(e, "join request could not be declined") },
      { status: 500 }
    )
  }
}
