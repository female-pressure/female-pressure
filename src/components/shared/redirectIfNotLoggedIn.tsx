import { auth } from "@/lib/auth-server"
import { endedSessionLoginUrl } from "@/lib/returnPath"
import { redirect } from "next/navigation"

/**
 * The member-area guard. It answers one question, "is there a session", and
 * returns the member id for the pages that go on to read data with it.
 *
 * It does not verify that the member exists: auth() has already done that in
 * this same request, on the same row and with the same predicate, since it ends
 * with getMemberById (member_id = $1 AND member_status > 'approved') and returns
 * null when there is no row.
 *
 * A missing session here is one that ended, not one that was never there: the
 * proxy turns away every cookie-less visitor to the guarded /member routes
 * before they reach a page.
 */
export default async function redirectIfNotLoggedIn(returnTo: string) {
  const session = await auth()
  if (!session?.user?.memberId) {
    redirect(endedSessionLoginUrl(returnTo))
  }

  return { session, memberId: session.user.memberId }
}
