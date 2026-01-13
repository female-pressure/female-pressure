import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"

export const metadata: Metadata = GenerateMetaData({
  title: "admin links",
  description: "edit links page",
})

export default function AdminEditPagesLinksPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit links page</h1>
      <p>todo</p>
    </>
  )
}
