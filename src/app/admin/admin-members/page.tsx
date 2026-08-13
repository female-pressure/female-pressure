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

export default async function AdminMembersPage({
  searchParams,
}: {
  searchParams: Promise<{ workfield?: string }>
}) {
  const { workfield } = await searchParams
  const initialWorkFields = workfield ? [workfield] : []
  const [
    members,
    availableGenres,
    availableLocations,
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
        key={workfield ?? "all"}
        members={members}
        availableGenres={availableGenres}
        availableLocations={availableLocations}
        availableWorkFields={availableWorkFields}
        availablePronouns={availablePronouns}
        availableStatuses={availableStatuses}
        maxCatalogLimits={maxCatalogLimits}
        slugChangeInterval={slugChangeInterval}
        initialWorkFields={initialWorkFields}
      />
    </>
  )
}
