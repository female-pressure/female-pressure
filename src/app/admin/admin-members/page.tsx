import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import { fetchSingleMembers } from "@/db/models/adminMembersModel"
import { getGenres, getWorkFields } from "@/db/models/searchModel"
import { getLocations } from "@/db/models/geoModel"
import { getPronouns } from "@/db/models/pronounsCatalogModel"
import { getMaxCatalog } from "@/db/models/maxCatalogModel"
import AdminMembersTable from "./AdminMembersTable"

export const metadata: Metadata = GenerateMetaData({
  title: "admin members",
  description: "admin member pages",
})

export default async function AdminMembersPage() {
  const [
    members,
    availableGenres,
    availableLocations,
    availableWorkFields,
    availablePronouns,
    maxCatalogLimits,
  ] = await Promise.all([
    fetchSingleMembers(),
    getGenres(),
    getLocations(),
    getWorkFields({ connected: true }),
    getPronouns(),
    getMaxCatalog(),
  ])

  return (
    <>
      <ScrollToTopOnMount />
      <AdminMembersTable
        members={members}
        availableGenres={availableGenres}
        availableLocations={availableLocations}
        availableWorkFields={availableWorkFields}
        availablePronouns={availablePronouns}
        maxCatalogLimits={maxCatalogLimits}
      />
    </>
  )
}
