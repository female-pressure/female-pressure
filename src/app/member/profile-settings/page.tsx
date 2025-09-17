import React from "react"
import redirectIfNotLoggedIn from "@/app/components/shared/redirectIfNotLoggedIn"

import ProfileSettingsForm from "./ProfileSettingsForm"
import { getWorkFields, getGenres } from "@/db/models/searchModel"
import { getPronouns } from "@/db/models/memberModel"
import { getMaxCatalog } from "@/db/models/maxCatalogModel"
import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "profile settings",
})

const MemberSettingsPage = async () => {
  const { member } = await redirectIfNotLoggedIn()

  const availableWorkFields = await getWorkFields()
  const availableGenres = await getGenres()
  const availablePronouns = await getPronouns()
  const maxCatalogLimits = await getMaxCatalog()

  return (
    <>
      <ScrollToTopOnMount />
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
