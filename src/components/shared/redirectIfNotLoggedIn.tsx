import { auth } from "@/lib/auth-server"
import { fetchMemberById } from "@/db/models/memberModel"
import { redirect } from "next/navigation"

export default async function redirectIfNotLoggedIn(returnTo: string) {
  const next = encodeURIComponent(returnTo)

  const session = await auth()
  if (!session || !session.user || !session.user.memberId) {
    redirect(`/member/login?next=${next}`)
  }
  const member = await fetchMemberById(session.user.memberId)
  if (!member) {
    redirect(`/member/login?next=${next}`)
  }

  return { session, member }
}
