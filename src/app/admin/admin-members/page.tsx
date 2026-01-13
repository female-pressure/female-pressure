import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"

export const metadata: Metadata = GenerateMetaData({
  title: "admin members",
  description: "admin member pages",
})

export default function AdminMembersPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>admin members</h1>
      <p>todo</p>
    </>
  )
}
