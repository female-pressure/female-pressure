import { connection } from "next/server"
import type { Metadata } from "next"

import React from "react"
import redirectIfNotLoggedIn from "@/components/shared/redirectIfNotLoggedIn"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import ProfileSettingsForm from "./ProfileSettingsForm"

import { getWorkFields, getGenres } from "@/db/models/searchModel"
import { getPronouns } from "@/db/models/pronounsCatalogModel"
import { getMaxCatalog } from "@/db/models/maxCatalogModel"
import { fetchMemberById, isRecordLockedByAdmin } from "@/db/models/memberModel"
import { getMediaDomains } from "@/db/models/mediaModel"

export const metadata: Metadata = GenerateMetaData({
  title: "profile settings",
})

const MemberSettingsPage = async () => {
  await connection()
  const { memberId } = await redirectIfNotLoggedIn("/member/profile-settings")
  const member = await fetchMemberById(memberId)

  const availableWorkFields = await getWorkFields()
  const availableGenres = await getGenres()
  const availablePronouns = await getPronouns()
  const maxCatalogLimits = await getMaxCatalog()
  const mediaDomains = await getMediaDomains()
  const isLocked = await isRecordLockedByAdmin(memberId)

  return (
    <>
      <ScrollToTopOnMount />
      <h1>profile settings</h1>
      <ProfileSettingsForm
        // the form copies the profile once: start over with the admin's changes
        // when the lock is gone
        key={isLocked ? "locked" : "open"}
        profile={member}
        availableWorkFields={availableWorkFields}
        availableGenres={availableGenres}
        availablePronouns={availablePronouns}
        maxCatalogLimits={maxCatalogLimits}
        isLocked={isLocked}
        mediaDomains={mediaDomains}
      />
    </>
  )
}

export default MemberSettingsPage
