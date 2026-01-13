import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"

export const metadata: Metadata = GenerateMetaData({
  title: "admin social media",
  description: "edit social media catalog",
})

export default function AdminEditCatalogsSocialMediaPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit social media</h1>
      <p>todo</p>
    </>
  )
}
