import { NextResponse } from "next/server"
import { auth } from "@/lib/auth-server"

/**
 * Custom get-session endpoint that reads from our encrypted JWT cookie
 * instead of querying a database session table.
 */
export async function GET() {
  try {
    const session = await auth()

    if (!session) {
      return NextResponse.json({ session: null, user: null })
    }

    // Return session in Better Auth's expected format
    return NextResponse.json({
      session: {
        userId: session.user.memberid,
        expiresAt: new Date(
          Date.now() + 30 * 24 * 60 * 60 * 1000
        ).toISOString(),
      },
      user: {
        id: session.user.memberid,
        email: session.user.email,
        name: session.user.name,
        // Custom fields
        memberid: session.user.memberid,
        slug: session.user.slug,
        role: session.user.role,
        isAdmin: session.user.isAdmin,
      },
    })
  } catch {
    return NextResponse.json({ session: null, user: null })
  }
}
