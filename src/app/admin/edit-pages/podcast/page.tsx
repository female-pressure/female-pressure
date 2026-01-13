import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"

export const metadata: Metadata = GenerateMetaData({
  title: "admin podcasts",
  description: "edit podcast page",
})

export default function AdminEditPagesPodcastPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit podcast page</h1>
      <p>todo</p>
    </>
  )
}
