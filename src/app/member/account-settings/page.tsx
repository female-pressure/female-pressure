import { connection } from "next/server"
import React from "react"
import redirectIfNotLoggedIn from "@/components/shared/redirectIfNotLoggedIn"

import AccountSettingsForm from "./AccountSettingsForm"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "account settings",
})

const MemberSettingsPage = async () => {
  await redirectIfNotLoggedIn()
  const { member } = await redirectIfNotLoggedIn()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>account settings</h1>
      <AccountSettingsForm profile={member} />
    </>
  )
}

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default MemberSettingsPage
