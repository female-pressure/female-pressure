"use server"

import { auth } from "../../auth"
import { redirect } from "next/navigation"
import { Metadata } from "next"
import { fetchFollowedMembers } from "../../../db/models/memberModel"
import SavedProfiles from "../../components/member/SavedProfiles"

export const metadata: Metadata = {
  title: "saved profiles",
}

const MemberSettingsPage = async () => {
  const session = await auth()
  if (!session || !session.user || !session.user.memberid) {
    return redirect("/members/login")
  }

  const profiles = await fetchFollowedMembers(session.user.memberid)
  if (profiles === null) {
    return null
  }

  return (
    <>
      <h1>{profiles.length} saved profiles</h1>
      <SavedProfiles profiles={profiles} />
    </>
  )
}

export default MemberSettingsPage
