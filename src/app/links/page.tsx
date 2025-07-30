import React from "react"
import { Metadata } from "next"
import { linkPageItems } from "@/db/models/contentModel"
import type Category from "../../interfaces/models/content"
import Accordion from "../components/links/Accordion"
import ScrollToTopOnMount from "../components/shared/ScrollToTopOnMount"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "links",
}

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
