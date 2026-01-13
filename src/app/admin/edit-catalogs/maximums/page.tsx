import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"

export const metadata: Metadata = GenerateMetaData({
  title: "admin maximums",
  description: "edit maximums catalog",
})

export default function AdminEditCatalogsMaximumsPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit maximums</h1>
      <p>todo</p>
    </>
  )
}
