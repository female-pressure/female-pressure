import { NextRequest, NextResponse } from "next/server"

import footer from "@/email/footer"
import { auth } from "@/lib/auth-server"
import { sendMail } from "@/lib/email"
import { deleteMemberApplication } from "@/db/models/memberApplicationModel"
import { composeDeclineDuplicateEmail } from "@/email/declineEmail"

type RouteContext = {
  params: Promise<{ memberId: string }>
}

export async function POST(req: NextRequest, context: RouteContext) {
  const session = await auth()
  if (!session?.user?.memberId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  }

  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 })
  }

  try {
    const { memberId } = await context.params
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
            firstName: applicant.first_name ?? "",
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
    // eslint-disable-next-line no-console
    console.error(e)
    return NextResponse.json(
      { error: "join request could not be declined" },
      { status: 500 }
    )
  }
}
