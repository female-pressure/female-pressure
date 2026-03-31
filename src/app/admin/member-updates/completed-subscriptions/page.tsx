import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"

export const metadata: Metadata = GenerateMetaData({
  title: "completed subscriptions",
  description: "view completed mailing list subscription requests",
})

export default function MailingListRequestsPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>completed subscriptions</h1>
      <p>todo</p>
    </>
  )
}
