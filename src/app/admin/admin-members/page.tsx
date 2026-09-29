import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React, { Suspense } from "react"
import {
  fetchSingleMembers,
  getMemberStatuses,
} from "@/db/models/adminMembersModel"
import { getGenres, getWorkFields } from "@/db/models/searchModel"
import { getLocations } from "@/db/models/geoModel"
import { getPronouns } from "@/db/models/pronounsCatalogModel"
import { membersOverMaximum } from "@/db/models/maxCatalogModel"
import {
  getMaxCatalog,
  getMaxCatalogInterval,
} from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"
import { auth } from "@/lib/auth-server"
import AdminMembersTable from "./AdminMembersTable"
import { getMediaDomains } from "@/db/models/mediaModel"

export const metadata: Metadata = GenerateMetaData({
  title: "admin members",
  description: "admin member pages",
})

export default async function AdminMembersPage({
  searchParams,
}: {
  searchParams: Promise<{
    workfield?: string
    genre?: string
    genrecategory?: string
    pronouns?: string
    // "<table_name>:<type>" from a member count on the edit maximums page
    over?: string
  }>
}) {
  const { workfield, genre, genrecategory, pronouns, over } = await searchParams
  const initialWorkFields = workfield ? [workfield] : []
  const initialPronouns = pronouns ? [pronouns] : []
  const [overTable, overType] = (over ?? "").split(":")
  const initialOverIds =
    overTable && overType ? await membersOverMaximum(overTable, overType) : []
  const initialGenres = genre ? [genre] : []
  const initialGenreCategories = genrecategory ? [genrecategory] : []
  const [
    members,
    availableGenres,
    availableLocations,
    availableWorkFields,
    availablePronouns,
    availableStatuses,
    maxCatalogLimits,
    session,
    mediaDomains,
  ] = await Promise.all([
    fetchSingleMembers(),
    getGenres(),
    getLocations(),
    getWorkFields(),
    getPronouns(),
    getMemberStatuses(),
    getMaxCatalog(),
    auth(),
    getMediaDomains(),
  ])
  const slugChangeInterval = formatDuration(
    await getMaxCatalogInterval("names", "slug_update")
  )
  const inviteValidity = formatDuration(
    await getMaxCatalogInterval("members", "invite_verify")
  )

  return (
    <>
      <ScrollToTopOnMount />
      <Suspense fallback={null}>
        <AdminMembersTable
          // a category name is the same string in ?genre= and ?genrecategory=,
          // so the key has to say which param it came from, or the table keeps
          // its old state instead of remounting with the new preselection
          key={`${workfield ?? ""}|${genre ?? ""}|${genrecategory ?? ""}|${pronouns ?? ""}|${over ?? ""}`}
          members={members}
          availableGenres={availableGenres}
          availableLocations={availableLocations}
          availableWorkFields={availableWorkFields}
          availablePronouns={availablePronouns}
          availableStatuses={availableStatuses}
          maxCatalogLimits={maxCatalogLimits}
          mediaDomains={mediaDomains}
          slugChangeInterval={slugChangeInterval}
          inviteValidity={inviteValidity}
          initialWorkFields={initialWorkFields}
          initialGenres={initialGenres}
          initialGenreCategories={initialGenreCategories}
          initialPronouns={initialPronouns}
          initialOverIds={initialOverIds}
          overLabel={over ?? null}
          adminMemberId={
            session?.user?.memberId ? String(session.user.memberId) : null
          }
        />
      </Suspense>
    </>
  )
}
