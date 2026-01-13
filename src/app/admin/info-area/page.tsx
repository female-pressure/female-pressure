import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"

export const metadata: Metadata = GenerateMetaData({
  title: "admin info area",
  description: "metrics, information, and statistics",
})

export default function AdminInfoAreaPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <h1>info area</h1>
      <p>todo</p>
    </>
  )
}
