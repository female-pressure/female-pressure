import redirectIfNotLoggedIn from "@/app/components/shared/redirectIfNotLoggedIn"

import { fetchFollowedMembers } from "@/db/models/memberModel"
import SavedProfiles from "../../components/member/SavedProfiles"
import type { Metadata } from "next"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"
import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"

export const metadata: Metadata = GenerateMetaData({
  title: "saved profiles",
})

const MemberSettingsPage = async () => {
  const { session } = await redirectIfNotLoggedIn()
  if (!session?.user?.memberid) {
    return null
  }
  const profiles = await fetchFollowedMembers(session.user.memberid)
  if (profiles === null) {
    return null
  }

  return (
    <>
      <ScrollToTopOnMount />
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
