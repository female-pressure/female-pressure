import type { Metadata } from "next"

import React from "react"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import JoinRequestsTable from "./JoinRequestsTable"
import { fetchJoinRequests } from "@/db/models/memberApplicationModel"
import { getMaxCatalogInterval } from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"
import { auth } from "@/lib/auth-server"

export const metadata: Metadata = GenerateMetaData({
  title: "admin join requests",
  description: "admin join requests",
})

export default async function PendingJoinRequestsPage() {
  const [joinRequests, linkValidity, session] = await Promise.all([
    fetchJoinRequests(),
    getMaxCatalogInterval("members", "create_account").then(formatDuration),
    auth(),
  ])
  const verifiedJoinRequests = joinRequests.filter(
    ({ email_verified }) => !!email_verified
  )
  return (
    <>
      <ScrollToTopOnMount />
      <h1>pending join requests</h1>
      <JoinRequestsTable
        requests={verifiedJoinRequests}
        linkValidity={linkValidity}
        adminMemberId={
          session?.user?.memberId ? String(session.user.memberId) : null
        }
      />
    </>
  )
}
