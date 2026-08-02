import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import {
  fetchSingleMembers,
  getMemberStatuses,
} from "@/db/models/adminMembersModel"
import { getGenres, getWorkFields } from "@/db/models/searchModel"
import { getLocations } from "@/db/models/geoModel"
import { getPronouns } from "@/db/models/pronounsCatalogModel"
import {
  getMaxCatalog,
  getMaxCatalogInterval,
} from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"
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
    // Admin uses the full catalog everywhere: both the members-table filters
    // (an admin benefits from seeing work fields/genres that return 0 results)
    // and the per-member profile edit forms. No connected/hide-unused variant
    // here — that is only for the public search, where empty options frustrate.
    availableWorkFields,
    availablePronouns,
    availableStatuses,
    maxCatalogLimits,
  ] = await Promise.all([
    fetchSingleMembers(),
    getGenres(),
    getLocations(),
    getWorkFields(),
    getPronouns(),
    getMemberStatuses(),
    getMaxCatalog(),
  ])
  const slugChangeInterval = formatDuration(
    await getMaxCatalogInterval("names", "slug_update")
  )

  return (
    <>
      <ScrollToTopOnMount />
      <AdminMembersTable
        members={members}
        availableGenres={availableGenres}
        availableLocations={availableLocations}
        availableWorkFields={availableWorkFields}
        availablePronouns={availablePronouns}
        availableStatuses={availableStatuses}
        maxCatalogLimits={maxCatalogLimits}
        slugChangeInterval={slugChangeInterval}
      />
    </>
  )
}
