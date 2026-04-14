import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"

export const metadata: Metadata = GenerateMetaData({
  title: "admin subscription requests",
  description: "admin mailing list subscription requests",
})

export default function MailingListRequestsPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>mailing list subscription requests</h1>
      <p>todo</p>
    </>
  )
}
