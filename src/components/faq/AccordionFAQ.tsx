"use client"

import type { FAQItem } from "@/interfaces/models/faq"
import type Category from "@/interfaces/models/faq"

import React, { useEffect, useRef, useState } from "react"
import MaskedIcon from "@/components/shared/MaskedIcon"
import SearchInput from "@/components/search/SearchInput"

import { answerKey } from "@/app/faq/answerText"
import { isSearchTerm, searchTermMatcher } from "@/lib/search"
import { toggle } from "@/lib/lists"

import styles from "@/app/faq/faq.module.scss"
import unfoldIcon from "../../../public/symbols/unfold.svg"

interface AccordionProps {
  categories: Category[]
  // the answers' plain text, extracted on the server
  answerIndex: Record<string, string>
}

// long enough that typing does not re-open categories on every character,
// short enough that the list still feels live
const DEBOUNCE_MS = 250

const Accordion: React.FC<AccordionProps> = ({ categories, answerIndex }) => {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([])
  const [expandedQuestions, setExpandedQuestions] = useState<{
    [key: string]: boolean
  }>({})
  // what is typed, and what is applied once typing settles
  const [searchInput, setSearchInput] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [expandedBeforeSearch, setExpandedBeforeSearch] = useState<
    string[] | null
  >(null)
  const debounce = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) => toggle(prev, category))
  }

  const toggleQuestion = (categoryTitle: string, question: string) => {
    const key = answerKey(categoryTitle, question)
    setExpandedQuestions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  // a search opens the categories that match, so it remembers what was open
  // before and puts that back when the search is cleared
  const applySearch = (value: string) => {
    const trimmed = value.trim()

    if (trimmed === "") {
      if (expandedBeforeSearch !== null) {
        setExpandedCategories(expandedBeforeSearch)
        setExpandedBeforeSearch(null)
      }
      setSearchTerm("")
      return
    }

    if (expandedBeforeSearch === null) {
      setExpandedBeforeSearch(expandedCategories)
    }
    setSearchTerm(trimmed)
  }

  const handleInputChange = (value: string) => {
    setSearchInput(value)
    clearTimeout(debounce.current)

    // clearing takes effect at once, typing settles first
    if (value.trim() === "") {
      applySearch("")
      return
    }
    debounce.current = setTimeout(() => applySearch(value), DEBOUNCE_MS)
  }

  const handleSubmit = (event: React.FormEvent) => {
    // enter is not needed, but should not reload the page either
    event.preventDefault()
    clearTimeout(debounce.current)
    applySearch(searchInput)
  }

  useEffect(() => () => clearTimeout(debounce.current), [])

  const isSearching = isSearchTerm(searchTerm)
  const matches = searchTermMatcher(searchTerm)
  const answerOf = (catTitle: string, item: FAQItem) =>
    answerIndex[answerKey(catTitle, item.question)] ?? ""
  const matchesItem = (catTitle: string, item: FAQItem) =>
    matches(item.question) || matches(answerOf(catTitle, item))
  const matchedInAnswerOnly = (catTitle: string, item: FAQItem) =>
    !matches(item.question) && matches(answerOf(catTitle, item))

  const visible = categories.map((category) => ({
    category,
    items: isSearching
      ? category.items.filter((item) => matchesItem(category.catTitle, item))
      : category.items,
  }))

  // while searching, the categories holding matches come first; sort is stable,
  // so both groups keep their original order
  const ordered = isSearching
    ? [...visible].sort(
        (a, b) => Number(b.items.length > 0) - Number(a.items.length > 0)
      )
    : visible

  const totalMatches = visible.reduce(
    (sum, entry) => sum + entry.items.length,
    0
  )
  const matchedCategories = visible.filter(
    (entry) => entry.items.length > 0
  ).length

  // the answers stay closed, so a match inside one is invisible - the question
  // on screen need not carry the term at all. saying how many explains them
  const answerOnlyMatches = visible.reduce(
    (sum, entry) =>
      sum +
      entry.items.filter((item) =>
        matchedInAnswerOnly(entry.category.catTitle, item)
      ).length,
    0
  )
  const answerAddition =
    answerOnlyMatches === 0 ? "" : `, ${answerOnlyMatches} of them in answers`

  const summary =
    totalMatches === 0
      ? `no matches for “${searchTerm}”`
      : `${totalMatches} ${totalMatches === 1 ? "match" : "matches"} in ` +
        `${matchedCategories} ${matchedCategories === 1 ? "category" : "categories"}` +
        answerAddition

  return (
    <>
      <form className={styles.searchRow} onSubmit={handleSubmit} role="search">
        <div className={styles.searchBox}>
          <SearchInput
            placeholder="search the questions and answers…"
            value={searchInput}
            onChange={handleInputChange}
            type="full-width"
          />
        </div>
        {isSearching && <div className={styles.searchSummary}>{summary}</div>}
      </form>

      <div className={styles.categoryWrapper}>
        {ordered.map(({ category, items }, categoryIndex) => {
          const hasMatches = items.length > 0
          const isDimmed = isSearching && !hasMatches
          const isExpanded = isSearching
            ? hasMatches
            : expandedCategories.includes(category.catTitle)
          const panelId = `faq-${categoryIndex}`

          return (
            <div
              key={category.catTitle}
              className={`${styles.category} ${isDimmed ? styles.categoryDimmed : ""}`}
            >
              <h5
                className={`${styles.categoryTitle} ${
                  isSearching ? styles.categoryTitleInert : ""
                } ${isSearching && hasMatches ? styles.categoryTitleMatch : ""}`}
              >
                <button
                  type="button"
                  className={styles.categoryToggle}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  // while searching, the search decides what is open, so no
                  // category responds to a click - and none pretends to
                  disabled={isSearching}
                  onClick={() => toggleCategory(category.catTitle)}
                >
                  {category.catTitle}
                </button>
              </h5>
              <div
                id={panelId}
                inert={!isExpanded}
                className={`${styles.linksWrapper} ${
                  isExpanded ? styles.expanded : ""
                } ${isSearching ? styles.noTransition : ""}`}
              >
                <div className={styles.collapseInner}>
                  {items.map((item: FAQItem, itemIndex: number) => {
                    const key = answerKey(category.catTitle, item.question)
                    const answerId = `${panelId}-${itemIndex}`
                    const isOpen = Boolean(expandedQuestions[key])
                    return (
                      <div key={item.question} className={styles.questionBlock}>
                        <p className={styles.question}>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={answerId}
                            onClick={() =>
                              toggleQuestion(category.catTitle, item.question)
                            }
                          >
                            <span>{item.question}</span>
                            <MaskedIcon
                              src={unfoldIcon}
                              width={16}
                              height={8}
                              color="var(--ocean)"
                              className={`${styles.arrow} ${
                                isOpen ? styles.rotated180 : ""
                              }`}
                            />
                          </button>
                        </p>
                        <div
                          id={answerId}
                          inert={!isOpen}
                          className={`${styles.answer} ${
                            isOpen ? styles.expanded : ""
                          }`}
                        >
                          <div className={styles.collapseInner}>
                            {item.answer}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default Accordion
