import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import { fetchCompletedMailingListRequests } from "@/db/models/memberApplicationModel"
import CompletedSubscriptionsTable from "./CompletedSubscriptionsTable"

export const metadata: Metadata = GenerateMetaData({
  title: "completed subscriptions",
  description: "view completed mailing list subscription requests",
})

export default async function MailingListRequestsPage() {
  const requests = await fetchCompletedMailingListRequests()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>completed subscriptions</h1>
      <CompletedSubscriptionsTable requests={requests} />
    </>
  )
}
