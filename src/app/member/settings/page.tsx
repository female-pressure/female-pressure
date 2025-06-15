import React from "react"
import ProfileSettingsForm from "./ProfileSettingsForm"
import {
  getGenres,
  getLocations,
  getWorkFields,
} from "../../../db/models/searchModel"

const MemberSettingsPage = async () => {
  const availableGenres = await getGenres()
  const availableLocations = await getLocations()
  const availableWorkFields = await getWorkFields()
  return (
    <>
      <h1>profile settings</h1>
      <ProfileSettingsForm
        availableGenres={availableGenres}
        availableLocations={availableLocations}
        availableWorkFields={availableWorkFields}
      />
    </>
  )
}

export default MemberSettingsPage
