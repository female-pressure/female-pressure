"use client"

import React, { useState } from "react"
import Image from "next/image"
import type { FAQItem } from "../../../interfaces/models/faq"
import type Category from "../../../interfaces/models/faq"
import styles from "../../faq/faq.module.scss"
import arrowDownIcon from "../../../../public/symbols/arrow-down.svg"

interface AccordionProps {
  categories: Category[]
}

const Accordion: React.FC<AccordionProps> = ({ categories }) => {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([])
  const [expandedQuestions, setExpandedQuestions] = useState<{[key: string]: boolean}>({})

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    )
  }

  const toggleQuestion = (categoryTitle: string, questionIndex: number) => {
    const key = `${categoryTitle}-${questionIndex}`
    setExpandedQuestions(prev => ({
      ...prev,
      [key]: !prev[key]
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
            <Image
              className={`${styles.arrow} ${
                expandedCategories.includes(category.catTitle) ? styles.rotated180 : ""
              }`}
              src={arrowDownIcon}
              alt="Arrow down icon"
              style={{ width: "18px", height: "10px" }}
              width={18}
              height={10}
            />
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
                  {item.question}
                  <Image
                    className={`${styles.arrow} ${
                      expandedQuestions[`${category.catTitle}-${index}`] ? styles.rotated180 : ""
                    }`}
                    src={arrowDownIcon}
                    alt="Arrow down icon"
                    style={{ width: "18px", height: "10px" }}
                    width={18}
                    height={10}
                  />
                </p>
                <div 
                  className={`${styles.answer} ${
                    expandedQuestions[`${category.catTitle}-${index}`] ? styles.expanded : ""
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
