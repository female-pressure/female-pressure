"use client"

import type { FAQItem } from "@/interfaces/models/faq"
import type Category from "../../interfaces/models/faq"

import React, { useState } from "react"
import MaskedIcon from "@/components/shared/MaskedIcon"

import styles from "../../app/faq/faq.module.scss"
import unfoldIcon from "../../../public/symbols/unfold.svg"

interface AccordionProps {
  categories: Category[]
}

const Accordion: React.FC<AccordionProps> = ({ categories }) => {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([])
  const [expandedQuestions, setExpandedQuestions] = useState<{
    [key: string]: boolean
  }>({})

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    )
  }

  const toggleQuestion = (categoryTitle: string, questionIndex: number) => {
    const key = `${categoryTitle}-${questionIndex}`
    setExpandedQuestions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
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
                <p
                  className={styles.question}
                  onClick={() => toggleQuestion(category.catTitle, index)}
                >
                  <span>{item.question}</span>
                  <MaskedIcon
                    src={unfoldIcon}
                    width={16}
                    height={8}
                    color="var(--ocean)"
                    alt="unfold arrow"
                    className={`${styles.arrow} ${
                      expandedQuestions[`${category.catTitle}-${index}`]
                        ? styles.rotated180
                        : ""
                    }`}
                  />
                </p>
                <div
                  className={`${styles.answer} ${
                    expandedQuestions[`${category.catTitle}-${index}`]
                      ? styles.expanded
                      : ""
                  }`}
                >
                  {item.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Accordion
