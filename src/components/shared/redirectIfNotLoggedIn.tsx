import { redirect } from "next/navigation"
import { auth } from "@/app/auth"
import { fetchMemberById } from "@/db/models/memberModel"

export default async function redirectIfNotLoggedIn() {
  const session = await auth()
  if (!session || !session.user || !session.user.memberid) {
    redirect("/forbidden")
  }
  const member = await fetchMemberById(session.user.memberid)
  if (!member) {
    redirect("/forbidden")
  }

  return { session, member }
}
