import { connection } from "next/server"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import type { Metadata } from "next"
import SavedProfilesPage from "./SavedProfilesPage"
import { fetchBookmarkedMembers } from "@/db/models/memberModel"
import redirectIfNotLoggedIn from "@/components/shared/redirectIfNotLoggedIn"

export const metadata: Metadata = GenerateMetaData({
  title: "saved profiles",
})

export default async function Page() {
  await connection()
  const { memberId } = await redirectIfNotLoggedIn("/member/saved-profiles")

  const profiles = await fetchBookmarkedMembers(memberId)
  if (!profiles) {
    return null
  }

  return <SavedProfilesPage profiles={profiles} />
}
