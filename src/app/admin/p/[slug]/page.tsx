import type { Metadata } from "next"

import { connection } from "next/server"
import { notFound } from "next/navigation"

import { auth, requireAdminLevel } from "@/lib/auth-server"
import { getMemberProfileData } from "@/db/models/memberModel"
import ProfileData from "@/components/p/ProfileData"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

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

  return (
    <>
      <ScrollToTopOnMount />
      <div className="contentWidth">
        <ProfileData member={member} admin />
      </div>
    </>
  )
}

export default AdminProfilePage
