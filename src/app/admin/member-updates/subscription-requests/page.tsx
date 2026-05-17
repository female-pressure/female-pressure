import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import { fetchPendingMailingListRequests } from "@/db/models/memberApplicationModel"
import SubscriptionRequestsTable from "./SubscriptionRequestsTable"
import Link from "next/link"

export const metadata: Metadata = GenerateMetaData({
  title: "admin subscription requests",
  description: "admin mailing list subscription requests",
})

export default async function MailingListRequestsPage() {
  const requests = await fetchPendingMailingListRequests()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>subscription requests</h1>
      <p>
        list moderators can subscribe members via our{" "}
        <Link
          className="clickLink"
          href="https://mailman.femalepressure.net/postorius/lists/list.mailman.femalepressure.net/mass_subscribe/"
          target="_blank"
          rel="noopener noreferrer"
          title="https://mailman.femalepressure.net/postorius/lists/list.mailman.femalepressure.net/mass_subscribe/"
        >
          mailman 3 admin interface
        </Link>
        . please don't forget to check the &quot;Pre Verified&quot; checkbox
        there!
      </p>
      <SubscriptionRequestsTable requests={requests} />
    </>
  )
}
