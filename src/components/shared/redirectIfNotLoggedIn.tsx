import { auth } from "@/lib/auth-server"
import { fetchMemberById } from "@/db/models/memberModel"
import { forbidden } from "next/navigation"

export default async function redirectIfNotLoggedIn() {
  const session = await auth()
  if (!session || !session.user || !session.user.memberid) {
    forbidden()
  }
  const member = await fetchMemberById(session.user.memberid)
  if (!member) {
    forbidden()
  }

  return { session, member }
}
