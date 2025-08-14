import type { Metadata } from "next"
import type { MemberProfileData } from "../../../interfaces/models/members"

import { notFound } from "next/navigation"
import { cache } from "react"
import { auth } from "../../auth"
import ProfileData from "../../components/p/ProfileData"
import { getMemberProfileData } from "../../../db/models/memberModel"
import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"

export const dynamic = "force-dynamic"

interface Props {
  params: Promise<{ slug: string }>
}

const getMemberProfileDataCachedHelper = cache(
  async (
    slug: string,
    accessMode: "public" | "member" | "self" | undefined,
    memberId: string
  ): Promise<MemberProfileData | null> => {
    return await getMemberProfileData(slug, accessMode, memberId)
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
  const memberId = session?.user.memberid
    ? session.user.memberid.toString()
    : ""
  return await getMemberProfileDataCachedHelper(slug, accessMode, memberId)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const member = await getMemberProfileDataCached({ params })

  return {
    title: member?.name || "member not found",
  }
}
const ProfilePage = async ({ params }: Props) => {
  const member = await getMemberProfileDataCached({ params })
  if (member === null || member === undefined) {
    return notFound()
  }

  return (
    <>
      <ScrollToTopOnMount />
      <ProfileData member={member} />
    </>
  )
}

export default ProfilePage
