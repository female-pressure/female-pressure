import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"

export const metadata: Metadata = GenerateMetaData({
  title: "admin press",
  description: "edit press review page",
})

export default function AdminEditPagesPressPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit press review page</h1>
      <p>todo</p>
    </>
  )
}
