import { ReactNode } from "react"

interface FAQItem {
  question: string
  answer: ReactNode
}

export type { FAQItem }

interface Category {
  catTitle: string
  items: FAQItem[]
}

export default Category
