import React from "react"

import { linkPageItems } from "@/db/models/contentModel"
import type Category from "../../interfaces/models/content"
import Accordion from "../components/links/Accordion"
import ScrollToTopOnMount from "../components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata = GenerateMetaData({
  title: "links",
  description: "explore the extensive female:pressure links collection.",
})
export const dynamic = "force-dynamic"

const LinksPage = async () => {
  const categories: Category[] = await linkPageItems()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>links</h1>
      <Accordion categories={categories} />
    </>
  )
}

export default LinksPage
