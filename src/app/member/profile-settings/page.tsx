"use server"

import React from "react"
import { Metadata } from "next"
import { auth } from "../../auth"
import ProfileSettingsForm from "./ProfileSettingsForm"
import { getWorkFields, getGenres } from "../../../db/models/searchModel"
import { fetchMemberByEmail, getPronouns } from "../../../db/models/memberModel"
import { getMaxCatalog } from "../../../db/models/getMaxCatalogModel"

export const metadata: Metadata = {
  title: "profile settings",
}

const MemberSettingsPage = async () => {
  const session = await auth()
  if (!session || !session.user || !session.user.email) {
    return null
  }
  const member = await fetchMemberByEmail(session.user.email)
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
