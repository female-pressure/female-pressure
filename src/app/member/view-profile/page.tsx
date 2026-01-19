import { connection } from "next/server"
import { auth } from "@/lib/auth-server"
import { getMemberProfileData } from "@/db/models/memberModel"
import ViewProfileClient from "./ViewProfileClient"
import { forbidden } from "next/navigation"

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default async function MyProfilePreviewPage() {
  await connection()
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
