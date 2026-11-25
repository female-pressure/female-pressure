import { connection } from "next/server"
import type { Metadata } from "next"

import React from "react"
import redirectIfNotLoggedIn from "@/components/shared/redirectIfNotLoggedIn"

import AccountSettingsForm from "./AccountSettingsForm"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

import { fetchMemberById, isRecordLockedByAdmin } from "@/db/models/memberModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"

export const metadata: Metadata = GenerateMetaData({
  title: "account settings",
})

const MemberSettingsPage = async () => {
  await connection()
  const { memberId } = await redirectIfNotLoggedIn("/member/account-settings")
  const member = await fetchMemberById(memberId)

  const isLocked = await isRecordLockedByAdmin(memberId)
  const slugChangeInterval = formatDuration(
    await getMaxCatalogInterval("names", "slug_update")
  )

  return (
    <>
      <ScrollToTopOnMount />
      <h1>account settings</h1>
      <AccountSettingsForm
        // the forms copy the profile once: start over with the admin's changes
        // when the lock is gone
        key={isLocked ? "locked" : "open"}
        profile={member}
        isLocked={isLocked}
        slugChangeInterval={slugChangeInterval}
      />
    </>
  )
}

export default MemberSettingsPage
