import type { Metadata } from "next"

import React from "react"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import JoinRequestsTable from "../pending-join-requests/JoinRequestsTable"
import { fetchJoinRequests } from "@/db/models/memberApplicationModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"

export const metadata: Metadata = GenerateMetaData({
  title: "incomplete join applications",
  description: "view incomplete applications",
})

export default async function IncompleteJoinRequestsPage() {
  const [joinRequests, linkValidity] = await Promise.all([
    fetchJoinRequests(),
    getMaxCatalogInterval("members", "create_account").then(formatDuration),
  ])
  const incompleteJoinApplications = joinRequests.filter(
    ({ email_verified }) => email_verified === null || email_verified === ""
  )
  return (
    <>
      <ScrollToTopOnMount />
      <h1>incomplete applications</h1>
      <JoinRequestsTable
        requests={incompleteJoinApplications}
        linkValidity={linkValidity}
        variant="incomplete"
      />
    </>
  )
}
