import type Category from "@/interfaces/models/faq"

import { faqData } from "./faqData"
import { buildAnswerIndex } from "./answerText"
import AccordionFAQ from "@/components/faq/AccordionFAQ"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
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
      <AccordionFAQ
        categories={categories}
        answerIndex={buildAnswerIndex(categories)}
      />
    </>
  )
}

export default FaqPage
