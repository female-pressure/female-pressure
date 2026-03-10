import type { Metadata } from "next"

import React from "react"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import JoinRequestsTable from "./JoinRequestsTable"
import { fetchJoinRequests } from "@/db/models/memberApplicationModel"

export const metadata: Metadata = GenerateMetaData({
  title: "admin join requests",
  description: "admin join requests",
})

export default async function PendingJoinRequestsPage() {
  const joinRequests = await fetchJoinRequests()
  const verifiedJoinRequests = joinRequests.filter(
    ({ email_verified }) => email_verified !== null && email_verified !== ""
  )
  return (
    <>
      <ScrollToTopOnMount />
      <h1>pending join requests</h1>
      <JoinRequestsTable requests={verifiedJoinRequests} />
    </>
  )
}
