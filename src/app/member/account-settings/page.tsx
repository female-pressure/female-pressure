import React from "react"

import { auth } from "../../auth"
import { fetchMemberById } from "../../../db/models/memberModel"
import AccountSettingsForm from "./AccountSettingsForm"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata = GenerateMetaData({
  title: "account settings",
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

  return (
    <>
      <h1>account settings</h1>
      <AccountSettingsForm profile={member} />
    </>
  )
}

export default MemberSettingsPage
