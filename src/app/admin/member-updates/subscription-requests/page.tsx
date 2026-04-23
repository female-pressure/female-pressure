import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import { fetchPendingMailingListRequests } from "@/db/models/memberApplicationModel"
import SubscriptionRequestsTable from "./SubscriptionRequestsTable"

export const metadata: Metadata = GenerateMetaData({
  title: "admin subscription requests",
  description: "admin mailing list subscription requests",
})

export default async function MailingListRequestsPage() {
  const requests = await fetchPendingMailingListRequests()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>mailing list subscription requests</h1>
      <SubscriptionRequestsTable requests={requests} />
    </>
  )
}
