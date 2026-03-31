import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"

export const metadata: Metadata = GenerateMetaData({
  title: "pending accounts",
  description: "view pending member accounts",
})

export default function PendingAccountsPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>pending accounts</h1>
      <p>todo</p>
    </>
  )
}
