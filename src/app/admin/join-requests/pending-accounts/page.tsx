import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import PendingAccountsTable from "./PendingAccountsTable"
import { fetchPendingAccounts } from "@/db/models/memberApplicationModel"

export const metadata: Metadata = GenerateMetaData({
  title: "pending accounts",
  description: "view pending member accounts",
})

export default async function PendingAccountsPage() {
  const pendingAccounts = await fetchPendingAccounts()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>pending accounts</h1>
      <PendingAccountsTable accounts={pendingAccounts} />
    </>
  )
}
