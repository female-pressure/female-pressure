import { notFound } from "next/navigation"
import { auth } from "../../auth"
import ProfileData from "../../components/p/ProfileData"
import { getMemberProfileData } from "../../../db/models/memberModel"

export const dynamic = "force-dynamic"

interface Props {
  params: Promise<{ slug: string }>
}

const ProfilePage = async ({ params }: Props) => {
  const { slug } = await params
  const session = await auth()
  const isLoggedIn = session && session.user
  const accessMode = isLoggedIn
    ? session.user.slug === slug
      ? "self"
      : "member"
    : "public"
  const member = await getMemberProfileData(slug, accessMode)

  if (member === null) {
    return notFound()
  }

  return (
    <section>
      <ProfileData member={member} />
    </section>
  )
}

export default ProfilePage
