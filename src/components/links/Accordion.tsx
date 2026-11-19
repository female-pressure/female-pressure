"use client"

import React, { useEffect, useRef, useState } from "react"
import type { Link, Category } from "@/interfaces/models/links"
import SearchInput from "@/components/search/SearchInput"
import MaskedIcon from "@/components/shared/MaskedIcon"
import CopyIcon from "@/components/shared/CopyIcon"
import clearIcon from "../../../public/symbols/xSymbol.svg"
import { isSearchTerm, linkMatcher, linkUrlOnlyMatch } from "@/lib/search"
import { toggle } from "@/lib/lists"
import { buildUrl } from "@/lib/app"

import styles from "@/app/links/links.module.scss"

interface AccordionProps {
  categories: Category[]
}

// long enough that typing does not re-open categories on every character,
// short enough that the list still feels live
const DEBOUNCE_MS = 250

const Accordion: React.FC<AccordionProps> = ({ categories }) => {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([])
  // what is typed, and what is applied once typing settles
  const [searchInput, setSearchInput] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [expandedBeforeSearch, setExpandedBeforeSearch] = useState<
    string[] | null
  >(null)
  const debounce = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [shouldScrollTop, setShouldScrollTop] = useState(false)
  const [copiedCategory, setCopiedCategory] = useState<string | null>(null)

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) => toggle(prev, category))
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

  // a fragment (/links#networks) opens that category and scrolls to it
  useEffect(() => {
    const openFromHash = () => {
      const key = window.location.hash.slice(1)
      const target = categories.find((c) => c.category === key)
      if (!target) {
        return
      }
      setExpandedCategories((prev) =>
        prev.includes(target.cat_title) ? prev : [...prev, target.cat_title]
      )
      document.getElementById(key)?.scrollIntoView()
    }

    openFromHash()
    window.addEventListener("hashchange", openFromHash)
    return () => window.removeEventListener("hashchange", openFromHash)
  }, [categories])

  const copyCategoryLink = (category: string) => {
    void navigator.clipboard.writeText(`${buildUrl("links")}#${category}`)
    setCopiedCategory(category)
    setTimeout(() => setCopiedCategory(null), 200)
  }

  const handleClearFromPill = () => {
    clearTimeout(debounce.current)
    setSearchInput("")
    applySearch("")
    setShouldScrollTop(true)
  }

  // scroll after the list has collapsed: in the click handler the page is still
  // long, and the browser clamps the scroll once it shrinks (visible on mobile)
  useEffect(() => {
    if (!shouldScrollTop) {
      return
    }
    window.scrollTo({ top: 0, behavior: "smooth" })
    setShouldScrollTop(false)
  }, [shouldScrollTop])

  const isSearching = isSearchTerm(searchTerm)
  const matchesTerm = linkMatcher(searchTerm)
  const isUrlOnlyMatch = linkUrlOnlyMatch(searchTerm)
  const visible = categories.map((category) => ({
    category,
    links: isSearching ? category.links.filter(matchesTerm) : category.links,
  }))

  // while searching, the categories holding matches come first; sort is stable,
  // so both groups keep their original order
  const ordered = isSearching
    ? [...visible].sort(
        (a, b) => Number(b.links.length > 0) - Number(a.links.length > 0)
      )
    : visible

  const totalMatches = visible.reduce(
    (sum, entry) => sum + entry.links.length,
    0
  )
  const matchedCategories = visible.filter(
    (entry) => entry.links.length > 0
  ).length

  // a row shows its title and keeps the url in the href, so a url-only match
  // is invisible; a count explains the odd-looking rows without a note on each
  const urlOnlyMatches = visible.reduce(
    (sum, entry) => sum + entry.links.filter(isUrlOnlyMatch).length,
    0
  )
  const urlAddition =
    urlOnlyMatches === 0 ? "" : `, ${urlOnlyMatches} of them in urls`

  const summary =
    totalMatches === 0
      ? `no matches for “${searchTerm}”`
      : `${totalMatches} ${totalMatches === 1 ? "match" : "matches"} in ` +
        `${matchedCategories} ${matchedCategories === 1 ? "category" : "categories"}` +
        urlAddition

  return (
    <>
      <form className={styles.searchRow} onSubmit={handleSubmit} role="search">
        <div className={styles.searchBox}>
          <SearchInput
            placeholder="search by title or url…"
            value={searchInput}
            onChange={handleInputChange}
            type="full-width"
          />
        </div>
        {isSearching && <div className={styles.searchSummary}>{summary}</div>}
      </form>

      <div className={styles.categoryWrapper}>
        {ordered.map(({ category, links }, index) => {
          const hasMatches = links.length > 0
          const isDimmed = isSearching && !hasMatches
          const isExpanded = isSearching
            ? hasMatches
            : expandedCategories.includes(category.cat_title)

          // the way out sits at the end of the matches, not at the very bottom
          // of the page below every dimmed category
          const isLastMatch = isSearching && index === matchedCategories - 1
          const showCopyLink = isExpanded && !isSearching
          const panelId = `${category.category}-links`

          return (
            <React.Fragment key={category.cat_title}>
              <div
                id={category.category}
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
                    // category responds to a click — and none pretends to
                    disabled={isSearching}
                    onClick={() => toggleCategory(category.cat_title)}
                  >
                    {category.cat_title}
                  </button>
                  <button
                    type="button"
                    className={`${styles.copyLink} ${
                      showCopyLink ? styles.copyLinkVisible : ""
                    }`}
                    aria-label="copy link to this category"
                    title="copy link to this category"
                    inert={!showCopyLink}
                    onClick={() => copyCategoryLink(category.category)}
                  >
                    <CopyIcon
                      copied={copiedCategory === category.category}
                      alt=""
                    />
                  </button>
                </h5>
                <div
                  id={panelId}
                  inert={!isExpanded}
                  className={`${styles.linksWrapper} ${
                    isExpanded ? styles.expanded : ""
                  } ${isSearching ? styles.noTransition : ""}`}
                >
                  <div className={styles.linksInner}>
                    {links.map((link: Link, index: number) => (
                      <div key={index}>
                        <a
                          href={link.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={link.link}
                        >
                          <p>
                            {link.link_name}{" "}
                            <span className={styles.linkLanguage}>
                              {link.language}
                            </span>
                          </p>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {isLastMatch && (
                <button
                  type="button"
                  className={styles.clearPill}
                  onClick={handleClearFromPill}
                  title={`clear search “${searchTerm}”`}
                >
                  <span>{searchTerm}</span>
                  <MaskedIcon
                    src={clearIcon}
                    alt="clear search"
                    size={14}
                    color="currentColor"
                  />
                </button>
              )}
            </React.Fragment>
          )
        })}
      </div>
    </>
  )
}

export default Accordion
