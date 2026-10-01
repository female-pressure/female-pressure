import { auth } from "@/lib/auth-server"
import { endedSessionLoginUrl } from "@/lib/returnPath"
import { redirect } from "next/navigation"

/**
 * no check that the member exists: auth() already did, in this same request.
 * a missing session here is one that ended: the proxy turns cookie-less
 * visitors away before they reach a /member page
 */
export default async function redirectIfNotLoggedIn(returnTo: string) {
  const session = await auth()
  if (!session?.user?.memberId) {
    redirect(endedSessionLoginUrl(returnTo))
  }

  return { session, memberId: session.user.memberId }
}
