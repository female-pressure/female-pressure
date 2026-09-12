import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import {
  fetchCompletedMailingListRequests,
  fetchPendingMailingListRequests,
} from "@/db/models/memberApplicationModel"
import SubscriptionRequests from "./SubscriptionRequests"

export const metadata: Metadata = GenerateMetaData({
  title: "admin subscription requests",
  description: "admin mailing list subscription requests",
})

export default async function SubscriptionRequestsPage() {
  const [pending, completed] = await Promise.all([
    fetchPendingMailingListRequests(),
    fetchCompletedMailingListRequests(),
  ])

  return (
    <>
      <ScrollToTopOnMount />
      <h1>subscription requests</h1>
      <SubscriptionRequests pending={pending} completed={completed} />
    </>
  )
}
