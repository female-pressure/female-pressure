import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import JoinRequestsTable from "./JoinRequestsTable"
import { mockJoinRequests } from "./mockJoinRequests"

export const metadata: Metadata = GenerateMetaData({
  title: "admin join requests",
  description: "admin join requests",
})

export default function PendingJoinRequestsPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>pending join requests</h1>
      <JoinRequestsTable requests={mockJoinRequests} />
    </>
  )
}
