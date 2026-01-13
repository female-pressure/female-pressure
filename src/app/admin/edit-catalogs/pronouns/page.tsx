import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"

export const metadata: Metadata = GenerateMetaData({
  title: "admin pronouns",
  description: "edit pronouns catalog",
})

export default function AdminEditCatalogsPronounsPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit pronouns</h1>
      <p>todo</p>
    </>
  )
}
