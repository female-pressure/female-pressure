import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import { fetchDeletedProfiles } from "@/db/models/deletedProfileModel"
import DeletedProfilesTable from "./DeletedProfilesTable"

export const metadata: Metadata = GenerateMetaData({
  title: "admin deleted profiles",
  description:
    "view deleted member profiles with timestamps, contact details, and optional reasons for account deletion",
})

export default async function DeletedProfilesPage() {
  const profiles = await fetchDeletedProfiles()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>deleted profiles</h1>
      <DeletedProfilesTable profiles={profiles} />
    </>
  )
}
