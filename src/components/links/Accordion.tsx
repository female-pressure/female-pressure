"use client"

import React, { useState } from "react"
import type { Link, Category } from "@/interfaces/models/links"
import styles from "../../app/links/links.module.scss"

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
        <div key={category.cat_title} className={styles.category}>
          <h5
            className={styles.categoryTitle}
            onClick={() => toggleCategory(category.cat_title)}
          >
            {category.cat_title}
          </h5>
          <div
            className={`${styles.linksWrapper} ${
              expandedCategories.includes(category.cat_title)
                ? styles.expanded
                : ""
            }`}
          >
            {category.links.map((link: Link, index: number) => (
              <div key={index} className={styles.linkItem}>
                <a
                  href={link.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.link}
                >
                  <p>
                    {link.link_name}{" "}
                    <span className={styles.linkLanguage}>{link.language}</span>
                  </p>
                </a>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Accordion
