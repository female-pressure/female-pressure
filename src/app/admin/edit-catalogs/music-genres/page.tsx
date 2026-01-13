import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"

export const metadata: Metadata = GenerateMetaData({
  title: "admin music genres",
  description: "edit music genres",
})

export default function AdminEditCatalogsMusicGenresPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit music genres</h1>
      <p>todo</p>
    </>
  )
}
