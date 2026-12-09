import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import { fetchDeclinedApplications } from "@/db/models/declinedApplicationModel"
import DeclinedApplicationsTable from "./DeclinedApplicationsTable"

export const metadata: Metadata = GenerateMetaData({
  title: "declined applications",
  description: "view join applications declined or deleted by an admin",
})

export default async function DeclinedApplicationsPage() {
  const applications = await fetchDeclinedApplications()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>declined applications</h1>
      <DeclinedApplicationsTable applications={applications} />
    </>
  )
}
