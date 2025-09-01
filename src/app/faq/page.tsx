import type Category from "../../interfaces/models/faq"

import { faqData } from "./faqData"
import AccordionFAQ from "../components/faq/AccordionFAQ"
import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import "../global.scss"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata = GenerateMetaData({
  title: "frequently asked questions",
  description:
    "frequently asked questions about the female:pressure network, its database and mailing list",
})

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
