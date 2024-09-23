interface FAQItem {
  question: string
  answer: string
}

export type { FAQItem }

interface Category {
  catTitle: string
  items: FAQItem[]
}

export default Category
