import GenerateMetaData from "@/app/components/shared/GenerateMetaData"
import type { Metadata } from "next"
import SavedProfilesPage from "./SavedProfilesPage"
import { fetchFollowedMembers } from "@/db/models/memberModel"
import redirectIfNotLoggedIn from "@/app/components/shared/redirectIfNotLoggedIn"

export const metadata: Metadata = GenerateMetaData({
  title: "saved profiles",
})

export default async function Page() {
  const { session } = await redirectIfNotLoggedIn()
  if (!session?.user?.memberid) return null

  const profiles = await fetchFollowedMembers(session.user.memberid)
  if (!profiles) return null

  return <SavedProfilesPage profiles={profiles} />
}
