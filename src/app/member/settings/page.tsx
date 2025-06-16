"use server"

import React from "react"
import { auth } from "../../auth"
import ProfileSettingsForm from "./ProfileSettingsForm"
import {
  getLocations,
  getWorkFields,
  getGenres,
} from "../../../db/models/searchModel"
import { fetchMemberByEmail } from "../../../db/models/memberModel"

const MemberSettingsPage = async () => {
  const session = await auth()
  if (!session || !session.user || !session.user.email) {
    return null
  }
  const member = await fetchMemberByEmail(session.user.email)
  if (!member) {
    return null
  }

  const availableLocations = await getLocations()
  const availableWorkFields = await getWorkFields()
  const availableGenres = await getGenres()

  return (
    <>
      <h1>profile settings</h1>
      <ProfileSettingsForm
        email={session.user.email}
        profile={member}
        availableLocations={availableLocations}
        availableWorkFields={availableWorkFields}
        availableGenres={availableGenres}
      />
    </>
  )
}

export default MemberSettingsPage
