import { auth } from "@/lib/auth-server"
import { endedSessionLoginUrl } from "@/lib/returnPath"
import { redirect } from "next/navigation"

/**
 * The member-area guard: is there a session, and the member id for the pages
 * that read data with it.
 *
 * It does not check that the member exists — auth() already did, in this same
 * request and on the same row, and returns null when there is none.
 *
 * A missing session here is one that ended rather than one that never was: the
 * proxy turns cookie-less visitors away before they reach a /member page.
 */
export default async function redirectIfNotLoggedIn(returnTo: string) {
  const session = await auth()
  if (!session?.user?.memberId) {
    redirect(endedSessionLoginUrl(returnTo))
  }

  return { session, memberId: session.user.memberId }
}
