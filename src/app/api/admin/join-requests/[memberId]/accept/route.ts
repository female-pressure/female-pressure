import { NextRequest, NextResponse } from "next/server"

import footer from "@/email/footer"
import { auth } from "@/lib/auth-server"
import { buildUrl } from "@/lib/app"
import { createRandomString } from "@/lib/auth"
import { sendMail } from "@/lib/email"
import { approveMemberApplication } from "@/db/models/memberApplicationModel"

type RouteContext = {
  params: Promise<{ memberId: string }>
}

export async function POST(req: NextRequest, context: RouteContext) {
  const session = await auth()
  if (!session?.user?.memberId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  try {
    const { memberId } = await context.params
    const token = createRandomString(64)
    const result = await approveMemberApplication(memberId, token)
    if (!result) {
      return NextResponse.json(
        { error: "join request not found or approval failed" },
        { status: 404 }
      )
    }

    const { message } = await req.json()
    const subject = "your join request has been approved"
    const createAccountLink = buildUrl("create-account", { token })

    sendMail(result.email, {
      subject,
      body: message.replace("[create account link]", createAccountLink),
      footer,
    })

    return NextResponse.json({ success: true })
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error(e)
    return NextResponse.json(
      { error: "join request could not be approved" },
      { status: 500 }
    )
  }
}
