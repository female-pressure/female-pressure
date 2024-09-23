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

  // Function to convert marked text and email addresses into clickable links
  const convertTextToLinks = (text: string) => {
    const linkRegex = /<([^>]+)> \[([^\]]+)\]/g // Matches <text> [url]
    const emailRegex = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g // Matches email addresses
    const parts = []
    let lastIndex = 0

    // Process all matches for links first
    let match
    while ((match = linkRegex.exec(text)) !== null) {
      const [fullMatch, linkText, linkUrl] = match

      // Push the text before the link
      if (match.index > lastIndex) {
        const beforeText = text.substring(lastIndex, match.index)
        // Check for any email addresses in the text before the link
        parts.push(...convertEmails(beforeText, emailRegex))
      }

      // Push the link as either internal or external
      if (linkUrl.startsWith("http")) {
        parts.push(
          <Link
            key={lastIndex}
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {linkText}
          </Link>
        )
      } else {
        parts.push(
          <Link key={lastIndex} href={linkUrl}>
            {linkText}
          </Link>
        )
      }

      // Update the last index to continue processing
      lastIndex = linkRegex.lastIndex
    }

    // Push any remaining text after the last match, checking for emails
    if (lastIndex < text.length) {
      const remainingText = text.substring(lastIndex)
      parts.push(...convertEmails(remainingText, emailRegex))
    }

    return parts
  }

  const convertEmails = (text: string, emailRegex: RegExp) => {
    const parts = []
    let lastEmailIndex = 0
    let emailMatch

    while ((emailMatch = emailRegex.exec(text)) !== null) {
      const email = emailMatch[0]

      if (emailMatch.index > lastEmailIndex) {
        parts.push(text.substring(lastEmailIndex, emailMatch.index))
      }

      parts.push(
        <Link key={emailMatch.index} href={`mailto:${email}`}>
          {email}
        </Link>
      )

      lastEmailIndex = emailRegex.lastIndex
    }

    if (lastEmailIndex < text.length) {
      parts.push(text.substring(lastEmailIndex))
    }

    return parts
  }

  return (
    <div className={styles.categoryWrapper}>
      {categories.map((category: Category) => (
        <div key={category.catTitle} className={styles.category}>
          <h4
            className={styles.categoryTitle}
            onClick={() => toggleCategory(category.catTitle)}
          >
            {category.catTitle}
          </h4>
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
                <p>{convertTextToLinks(item.answer)}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Accordion
