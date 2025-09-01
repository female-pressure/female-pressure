import React from "react"
import { auth } from "../../auth"
import ProfileSettingsForm from "./ProfileSettingsForm"
import { getWorkFields, getGenres } from "../../../db/models/searchModel"
import { fetchMemberById, getPronouns } from "../../../db/models/memberModel"
import { getMaxCatalog } from "../../../db/models/maxCatalogModel"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata = GenerateMetaData({
  title: "profile settings",
})

const MemberSettingsPage = async () => {
  const session = await auth()
  if (!session || !session.user || !session.user.memberid) {
    return null
  }
  const member = await fetchMemberById(session.user.memberid)
  if (!member) {
    return null
  }

  const availableWorkFields = await getWorkFields()
  const availableGenres = await getGenres()
  const availablePronouns = await getPronouns()
  const maxCatalogLimits = await getMaxCatalog()

  return (
    <>
      <h1>profile settings</h1>
      <ProfileSettingsForm
        profile={member}
        availableWorkFields={availableWorkFields}
        availableGenres={availableGenres}
        availablePronouns={availablePronouns}
        maxCatalogLimits={maxCatalogLimits}
      />
    </>
  )
}

export default MemberSettingsPage
