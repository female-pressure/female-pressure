import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"

export const metadata: Metadata = GenerateMetaData({
  title: "admin events",
  description: "edit events page",
})

export default function AdminEditPagesEventsPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit events page</h1>
      <p>todo</p>
    </>
  )
}
