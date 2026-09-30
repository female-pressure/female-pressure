import { NextRequest, NextResponse } from "next/server"

import footer from "@/email/footer"
import { requireAdminSection } from "@/lib/auth-server"
import { sendMail } from "@/lib/email"
import { deleteMemberApplication } from "@/db/models/memberApplicationModel"
import { composeDeclineDuplicateEmail } from "@/email/declineEmail"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"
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
    const lockProblem = await editLockProblem(memberId, adminMemberId)
    if (lockProblem) {
      return NextResponse.json({ error: lockProblem }, { status: 423 })
    }
    const applicant = await deleteMemberApplication(memberId)
    if (!applicant) {
      return NextResponse.json(
        { error: "join request not found" },
        { status: 404 }
      )
    }

    const payload = await req.json()
    const subject = "your application to join female:pressure"

    // A duplicate decline sends { intro, outro } and the links are composed
    // here (server-side, real BASE_URL) so they can't be edited away; a normal
    // decline sends the full { message } as before.
    const body =
      typeof payload?.intro === "string" && typeof payload?.outro === "string"
        ? composeDeclineDuplicateEmail({
            intro: payload.intro,
            outro: payload.outro,
          })
        : payload.message

    sendMail(applicant.email, {
      subject,
      body,
      footer,
    })

    return NextResponse.json({ success: true })
  } catch (e) {
    return NextResponse.json(
      { error: adminErrorMessage(e, "join request could not be declined") },
      { status: 500 }
    )
  }
}
