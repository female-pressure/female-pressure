import { auth } from "../../auth"
import { redirect } from "next/navigation"

import { fetchFollowedMembers } from "../../../db/models/memberModel"
import SavedProfiles from "../../components/member/SavedProfiles"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata = GenerateMetaData({
  title: "saved profiles",
})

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
      {profiles.length === 0 && (
        <p className="zeroProfilesMessage">
          start to add member profiles to this page by clicking the heart icon
          on any profile you like.
        </p>
      )}
      <SavedProfiles profiles={profiles} />
    </>
  )
}

export default MemberSettingsPage
