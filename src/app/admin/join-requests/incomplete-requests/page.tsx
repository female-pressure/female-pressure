import type { Metadata } from "next"

import React from "react"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import JoinRequestsTable from "../pending-join-requests/JoinRequestsTable"
import { fetchJoinRequests } from "@/db/models/memberApplicationModel"

export const metadata: Metadata = GenerateMetaData({
  title: "admin incomplete requests",
  description: "admin incomplete requests",
})

export default async function IncompleteJoinRequestsPage() {
  const joinRequests = await fetchJoinRequests()
  const incompleteJoinRequests = joinRequests.filter(
    ({ email_verified }) => email_verified === null || email_verified === ""
  )
  return (
    <>
      <ScrollToTopOnMount />
      <h1>incomplete requests</h1>
      <JoinRequestsTable requests={incompleteJoinRequests} />
    </>
  )
}
