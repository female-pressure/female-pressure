import type Category from "../../interfaces/models/faq"
import { Metadata } from "next"

import { faqData } from "./faqData"
import AccordionFAQ from "../components/faq/AccordionFAQ"
import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import "../globals.scss"

export const metadata: Metadata = {
  title: "frequently asked questions",
}

const FaqPage = async () => {
  const categories: Category[] = faqData

  return (
    <>
      <ScrollToTopOnMount />
      <h1>frequently asked questions</h1>
      <AccordionFAQ categories={categories} />
    </>
  )
}

export default FaqPage
