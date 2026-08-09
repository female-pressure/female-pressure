import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"

export const metadata: Metadata = GenerateMetaData({
  title: "edit projects page",
  description: "edit projects page",
})

export default function AdminEditPagesProjectsPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit projects page</h1>
      <p>todo</p>
    </>
  )
}
