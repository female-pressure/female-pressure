import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"

export const metadata: Metadata = GenerateMetaData({
  title: "admin work fields",
  description: "edit work fields",
})

export default function AdminEditCatalogsWorkFieldsPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit work fields</h1>
      <p>todo</p>
    </>
  )
}
