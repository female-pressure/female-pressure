import type { Metadata } from "next"
import type { MemberProfileData } from "@/interfaces/models/members"
import type { Role } from "@/interfaces/Role"
import type { Route } from "next"

import { connection } from "next/server"
import { notFound } from "next/navigation"
import { cache } from "react"
import { auth } from "@/lib/auth-server"
import { getBaseUrl } from "@/lib/app"
import ProfileData from "@/components/p/ProfileData"
import ProfileAdminInfo from "@/components/p/ProfileAdminInfo"
import {
  fetchAdminMemberById,
  getMemberProfileData,
} from "@/db/models/memberModel"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import { ADMIN_SECTION_MIN_LEVEL, hasAdminLevel } from "@/lib/adminAccess"

interface Props {
  params: Promise<{ slug: string }>
}

const getMemberProfileDataCachedHelper = cache(
  async (
    slug: string,
    accessMode: "public" | "member" | "self" | undefined,
    memberId: string,
    role: Role
  ): Promise<MemberProfileData | null> => {
    return await getMemberProfileData(slug, accessMode, memberId, role)
  }
)

const getMemberProfileDataCached = async ({
  params,
}: Props): Promise<MemberProfileData | null> => {
  const { slug } = await params
  const session = await auth()
  const isLoggedIn = session && session.user
  const accessMode = isLoggedIn
    ? session.user.slug === slug
      ? "self"
      : "member"
    : "public"
  const memberId = session?.user.memberId
    ? session.user.memberId.toString()
    : ""
  const role = session?.user?.role ?? "member"
  return await getMemberProfileDataCachedHelper(
    slug,
    accessMode,
    memberId,
    role
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const member = await getMemberProfileDataCached({ params })

  if (!member?.name) {
    return {}
  }
  return {
    title: member.name,
    description: `female:pressure page of ${member?.name ?? "Unknown"}:${member?.workfields?.length ? " " + member.workfields.join(", ") : ""}${member?.genres?.length ? " focused on " + member.genres.join(", ") : ""}${member?.location?.length ? " based in " + member.location.join(", ") : ""}`,
    keywords: `${member.name}, ${member?.workfields ? member?.workfields.join(", ") : ""} ${member?.genres ? member?.genres.join(", ") : ""}`,
    openGraph: {
      title: member.name,
      url: `${getBaseUrl()}/p/${member.slug}`,
    },
    twitter: {
      title: member.name,
    },
  }
}
const ProfilePage = async ({ params }: Props) => {
  await connection()
  const member = await getMemberProfileDataCached({ params })
  if (member === null || member === undefined) {
    return notFound()
  }
  const session = await auth()
  const settingsHref = hasAdminLevel(
    session?.user?.role,
    ADMIN_SECTION_MIN_LEVEL["admin-members"]
  )
    ? (`/admin/admin-members?member=${member.member_id}` as Route)
    : undefined
  const adminMember = hasAdminLevel(session?.user?.role, "approval")
    ? await fetchAdminMemberById(member.member_id.toString())
    : null

  return (
    <>
      <ScrollToTopOnMount />
      <div className="contentWidth">
        <ProfileData member={member} settingsHref={settingsHref} />
        {adminMember && <ProfileAdminInfo member={adminMember} />}
      </div>
    </>
  )
}

export default ProfilePage
