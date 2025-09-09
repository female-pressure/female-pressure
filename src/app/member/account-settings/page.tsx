import React from "react"
import redirectIfNotLoggedIn from "@/app/components/shared/redirectIfNotLoggedIn"

import AccountSettingsForm from "./AccountSettingsForm"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata = GenerateMetaData({
  title: "account settings",
})

const MemberSettingsPage = async () => {
  await redirectIfNotLoggedIn()
  const { member } = await redirectIfNotLoggedIn()

  return (
    <>
      <h1>account settings</h1>
      <AccountSettingsForm profile={member} />
    </>
  )
}

export default MemberSettingsPage
