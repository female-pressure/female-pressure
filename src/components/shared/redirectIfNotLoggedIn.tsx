import { auth } from "@/lib/auth-server"
import { fetchMemberById } from "@/db/models/memberModel"
import { forbidden } from "next/navigation"

export default async function redirectIfNotLoggedIn() {
  const session = await auth()
  if (!session || !session.user || !session.user.memberId) {
    forbidden()
  }
  const member = await fetchMemberById(session.user.memberId)
  if (!member) {
    forbidden()
  }

  return { session, member }
}
