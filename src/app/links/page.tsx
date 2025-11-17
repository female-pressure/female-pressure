import { connection } from "next/server"
import React from "react"

import { linkPageItems } from "@/db/models/contentModel"
import type Category from "../../interfaces/models/content"
import Accordion from "@/components/links/Accordion"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "links",
  description: "explore the extensive female:pressure links collection.",
})

const LinksPage = async () => {
  await connection()
  const categories: Category[] = await linkPageItems()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>links</h1>
      <Accordion categories={categories} />
    </>
  )
}

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default LinksPage
