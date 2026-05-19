import { NextRequest, NextResponse } from "next/server"

import footer from "@/email/footer"
import { auth } from "@/lib/auth-server"
import { sendMail } from "@/lib/email"
import { deleteMemberApplication } from "@/db/models/memberApplicationModel"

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
    const email = await deleteMemberApplication(memberId)
    if (!email) {
      return NextResponse.json(
        { error: "join request not found" },
        { status: 404 }
      )
    }

    const { message } = await req.json()
    const subject = "your application to join female:pressure"

    sendMail(email, {
      subject,
      body: message,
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
