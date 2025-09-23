import { auth } from "@/app/auth"
import { getMemberProfileData } from "@/db/models/memberModel"
import { redirect } from "next/navigation"
import PreviewProfileClient from "./PreviewProfileClient"

export default async function MyProfilePreviewPage() {
  const session = await auth()
  if (!session?.user) {
    redirect("/login")
  }

  const slug = session.user.slug
  const memberid = session.user.memberid

  // check both slug and memberid are defined
  if (!slug || !memberid) {
    redirect("/login") // or handle error as you want
  }

  // both are strings here
  const memberId = memberid.toString()
  const memberSlug = slug.toString()

  const memberData = await getMemberProfileData(memberSlug, "member", memberId)

  return <PreviewProfileClient slug={memberSlug} initialData={memberData} />
}
