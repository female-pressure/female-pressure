import React from "react"
import { faqData } from "./faqData"
import type Category from "../../interfaces/models/faq"
import AccordionFAQ from "../components/faq/AccordionFAQ"
import "../globals.scss"

const FaqPage = async () => {
  const categories: Category[] = faqData

  return (
    <>
      <h1>frequently asked questions</h1>
      <AccordionFAQ categories={categories} />
    </>
  )
}

export default FaqPage
