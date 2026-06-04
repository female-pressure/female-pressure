import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import { fetchSingleMembers } from "@/db/models/adminInfoModel"
import { getGenres, getWorkFields } from "@/db/models/searchModel"
import { getLocations } from "@/db/models/geoModel"
import AdminMembersTable from "./AdminMembersTable"

export const metadata: Metadata = GenerateMetaData({
  title: "admin members",
  description: "admin member pages",
})

export default async function AdminMembersPage() {
  const [members, availableGenres, availableLocations, availableWorkFields] =
    await Promise.all([
      fetchSingleMembers(),
      getGenres(),
      getLocations(),
      getWorkFields({ connected: true }),
    ])

  return (
    <>
      <ScrollToTopOnMount />
      <h1>admin single member accounts</h1>
      <AdminMembersTable
        members={members}
        availableGenres={availableGenres}
        availableLocations={availableLocations}
        availableWorkFields={availableWorkFields}
      />
    </>
  )
}
