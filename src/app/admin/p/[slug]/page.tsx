import type { Metadata, Route } from "next"

import { connection } from "next/server"
import { notFound } from "next/navigation"

import { auth, requireAdminLevel } from "@/lib/auth-server"
import { getMemberProfileData } from "@/db/models/memberModel"
import ProfileData from "@/components/p/ProfileData"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { ADMIN_SECTION_MIN_LEVEL, hasAdminLevel } from "@/lib/adminAccess"

export const metadata: Metadata = GenerateMetaData({
  title: "member profile",
})

interface Props {
  params: Promise<{ slug: string }>
}

const AdminProfilePage = async ({ params }: Props) => {
  await connection()
  await requireAdminLevel("approval")

  const { slug } = await params
  const session = await auth()
  const memberId = session?.user?.memberId
    ? session.user.memberId.toString()
    : ""
  const role = session?.user?.role ?? "member"

  const member = await getMemberProfileData(slug, "admin", memberId, role)
  if (!member) {
    return notFound()
  }
  const settingsHref = hasAdminLevel(
    role,
    ADMIN_SECTION_MIN_LEVEL["admin-members"]
  )
    ? (`/admin/admin-members?member=${member.member_id}` as Route)
    : undefined

  return (
    <>
      <ScrollToTopOnMount />
      <div className="contentWidth">
        <ProfileData member={member} admin settingsHref={settingsHref} />
      </div>
    </>
  )
}

export default AdminProfilePage
