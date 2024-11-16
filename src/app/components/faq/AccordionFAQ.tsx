"use client"

import React, { useState } from "react"
import type { FAQItem } from "../../../interfaces/models/faq"
import type Category from "../../../interfaces/models/faq"
import styles from "../../faq/faq.module.scss"
import Link from "next/link"

interface AccordionProps {
  categories: Category[]
}

const Accordion: React.FC<AccordionProps> = ({ categories }) => {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([])

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    )
  }

  return (
    <div className={styles.categoryWrapper}>
      {categories.map((category: Category) => (
        <div key={category.catTitle} className={styles.category}>
          <h5
            className={styles.categoryTitle}
            onClick={() => toggleCategory(category.catTitle)}
          >
            {category.catTitle}
          </h5>
          <div
            className={`${styles.linksWrapper} ${
              expandedCategories.includes(category.catTitle)
                ? styles.expanded
                : ""
            }`}
          >
            {category.items.map((item: FAQItem, index: number) => (
              <div key={index} className={styles.linkItem}>
                <p className={styles.question}>{item.question}</p>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Accordion
