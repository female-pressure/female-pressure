import { auth } from "@/app/auth"
import { getMemberProfileData } from "@/db/models/memberModel"
import ViewProfileClient from "./ViewProfileClient"
import { forbidden } from "next/navigation"

export default async function MyProfilePreviewPage() {
  const session = await auth()
  if (!session?.user) {
    forbidden()
  }

  const slug = session.user.slug
  const memberid = session.user.memberid

  // check both slug and memberid are defined
  if (!slug || !memberid) {
    forbidden()
  }

  // both are strings here
  const memberId = memberid.toString()
  const memberSlug = slug.toString()

  const memberData = await getMemberProfileData(memberSlug, "member", memberId)

  return <ViewProfileClient slug={memberSlug} initialData={memberData} />
}
