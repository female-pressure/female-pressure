import { connection } from "next/server"
import { auth } from "@/lib/auth-server"
import { getMemberProfileData } from "@/db/models/memberModel"
import ViewProfileClient from "./ViewProfileClient"
import { stripMemberEmails } from "./emailWire"
import { notFound, redirect } from "next/navigation"
import { endedSessionLoginUrl } from "@/lib/returnPath"

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default async function MyProfilePreviewPage() {
  await connection()
  const session = await auth()
  if (!session?.user?.memberId) {
    // not logged in is not a permissions problem — log in and come back here
    redirect(endedSessionLoginUrl("/member/view-profile"))
  }

  const { slug } = session.user

  const memberData = await getMemberProfileData(
    slug,
    "member",
    session.user.memberId
  )
  if (!memberData) {
    // admin_only members have no public /p/[slug]. send an admin viewer to the
    // admin-facing profile
    if (session.user.isAdmin) {
      redirect(`/admin/p/${slug}`)
    }
    notFound()
  }

  return (
    <ViewProfileClient
      slug={slug}
      initialData={stripMemberEmails(memberData)}
    />
  )
}
