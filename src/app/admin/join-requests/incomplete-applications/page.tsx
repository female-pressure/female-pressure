import type { Metadata } from "next"

import React from "react"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import JoinRequestsTable from "../pending-join-requests/JoinRequestsTable"
import { fetchJoinRequests } from "@/db/models/memberApplicationModel"

export const metadata: Metadata = GenerateMetaData({
  title: "incomplete join applications",
  description: "view incomplete applications",
})

export default async function IncompleteJoinRequestsPage() {
  const joinRequests = await fetchJoinRequests()
  const incompleteJoinApplications = joinRequests.filter(
    ({ email_verified }) => email_verified === null || email_verified === ""
  )
  return (
    <>
      <ScrollToTopOnMount />
      <h1>incomplete applications</h1>
      <JoinRequestsTable requests={incompleteJoinApplications} />
    </>
  )
}
