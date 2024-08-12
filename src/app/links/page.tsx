import React from "react"
import { linkPageItems } from "@/db/models/contentModel"
import type Category from "../../interfaces/models/content"
import Accordion from "../components/links/Accordion"

export const dynamic = "force-dynamic"


const LinksPage = async () => {
  const categories: Category[] = await linkPageItems()

  return (
    <>
      <h1>links</h1>
      <Accordion categories={categories} />
    </>
  )
}

export default LinksPage
