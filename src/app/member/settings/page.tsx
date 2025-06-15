import React from "react"
import ProfileSettingsForm from "./ProfileSettingsForm"
import { getLocations, getWorkFields } from "../../../db/models/searchModel"

const MemberSettingsPage = async () => {
  const availableLocations = await getLocations()
  const availableWorkFields = await getWorkFields()
  return (
    <>
      <h1>profile settings</h1>
      <ProfileSettingsForm
        availableLocations={availableLocations}
        availableWorkFields={availableWorkFields}
      />
    </>
  )
}

export default MemberSettingsPage
