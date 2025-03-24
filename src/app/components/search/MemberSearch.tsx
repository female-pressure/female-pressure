"use client"

import type {
  Genres,
  Member,
  PageSize,
  WorkFields,
} from "@/interfaces/models/search"

import { useState, useEffect, useLayoutEffect, useRef } from "react"
import { useSearchParams } from "next/navigation"
import FilterTree from "./FilterTree"
import SearchInput from "./SearchInput"
import Pager from "./Pager"
import PageSizeSelector from "./PageSizeSelector"
import SearchResultList from "./SearchResultList"
import styles from "./search.module.scss"
import Image from "next/image"
import clearSymbol from "../../../../public/symbols/clearSymbol.svg"

type FilterPanel = "genre" | "work field" | "location"

interface Props {
  availableGenres: Genres
  availableWorkFields: WorkFields
}

const DEFAULT_PAGE_SIZE = 10

const MemberSearch = (props: Props) => {
  // component parameters
  const searchParams = useSearchParams()
  const scrollToTop = searchParams.get("scroll-to-top")
  const previousController = useRef<AbortController | null>(null)
  const { availableGenres, availableWorkFields } = props
  const dropdownContainerRef = useRef<HTMLDivElement>(null)

  // component state
  const [selectedGenreParents, setSelectedGenreParents] = useState<string[]>([])
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])
  const [selectedWorkFields, setSelectedWorkFields] = useState<string[]>([])
  const [openFilterPanels, setOpenFilterPanels] = useState<FilterPanel[]>([])
  const [pageSize, setPageSize] = useState<PageSize>(DEFAULT_PAGE_SIZE)
  const [currentPage, setCurrentPage] = useState(0)
  const [term, setTerm] = useState<string>("")
  const [total, setTotal] = useState<number>(0)
  const [searchResults, setSearchResults] = useState<Map<string, Member>>(
    new Map()
  )

  // derived values
  const pages = pageSize > 0 ? Math.ceil(total / pageSize) : 0
  const filters = [
    ...selectedGenreParents,
    ...selectedGenres,
    ...selectedWorkFields,
  ]
  const activeSearch =
    term ||
    selectedGenres.length > 0 ||
    selectedGenreParents.length > 0 ||
    selectedWorkFields.length > 0

  // effects
  useLayoutEffect(() => {
    if (scrollToTop) window.scrollTo({ top: 0 })
  }, [currentPage])

  // if the search parameters change reset the pager lest one be lost on an empty page
  useEffect(() => {
    setCurrentPage(0)
  }, [term, selectedGenreParents, selectedGenres, selectedWorkFields])

  //close filter dropdowns if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(event.target as Node)
      ) {
        setOpenFilterPanels([]) // Close both dropdowns
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // do the search when search parameters change
  useEffect(() => {
    const offset = currentPage * pageSize
    const limit = pageSize
    search(
      term,
      [...selectedGenreParents, ...selectedGenres],
      selectedWorkFields,
      offset,
      limit
    )
  }, [
    term,
    selectedGenreParents,
    selectedGenres,
    selectedWorkFields,
    currentPage,
    pageSize,
  ])

  async function search(
    term: string,
    genreFilters: string[],
    workfieldFilters: string[],
    offset: number,
    limit: number
  ) {
    if (previousController.current) {
      try {
        previousController.current.abort()
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error(e)
      }
    }

    const url = "/api/member-search"
    const controller = new AbortController()
    const signal = controller.signal
    previousController.current = controller
    let response
    try {
      response = await fetch(url, {
        method: "POST",
        signal,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          term,
          genreFilters,
          workfieldFilters,
          offset,
          limit,
        }),
      })
    } catch (e: unknown) {
      if (e instanceof Error && e.name === "AbortError") {
        return
      }
      // eslint-disable-next-line no-console
      console.error(e)
      return
    }

    const result = await response.json()
    if (!response.ok) {
      // eslint-disable-next-line no-console
      console.error(result.errors)
      // setErrors(result.errors)
    }

    setTotal(result.total)
    setSearchResults(new Map(result.results.map((r: Member) => [r.slug, r])))
  }

  const toggleOpenFilter = (filter: FilterPanel) =>
    setOpenFilterPanels((prev) =>
      prev.includes(filter)
        ? prev.filter((p) => p !== filter)
        : [...prev, filter]
    )

  const clearAllFilters = () => {
    setSelectedGenres([])
    setSelectedGenreParents([])
    setSelectedWorkFields([])
    setTerm("")
  }

  const removeFilter = (filter: string) => {
    setSelectedGenreParents((prev) => prev.filter((item) => item !== filter))
    setSelectedGenres((prev) => prev.filter((item) => item !== filter))
    setSelectedWorkFields((prev) => prev.filter((item) => item !== filter))
  }

  return (
    <div className={styles.searchWrapper}>
      {" "}
      <div className={styles.topSearch}>
        <SearchInput
          placeholder="search for name, location, work field, or music genre"
          value={term}
          onChange={setTerm}
          type="freeText"
        />
      </div>
      <div className={styles.filtersWrapper} ref={dropdownContainerRef}>
        <FilterTree
          title="work field"
          availableFilters={availableWorkFields}
          isOpen={openFilterPanels.includes("work field")}
          toggleOpen={() => toggleOpenFilter("work field")}
          isParentSelectable={false}
          selectedParents={[]}
          selectedChildren={selectedWorkFields}
          setSelectedParents={() => {}}
          setSelectedChildren={setSelectedWorkFields}
        />
        <FilterTree
          title="music genre"
          availableFilters={availableGenres}
          isOpen={openFilterPanels.includes("genre")}
          toggleOpen={() => toggleOpenFilter("genre")}
          isParentSelectable={true}
          selectedParents={selectedGenreParents}
          selectedChildren={selectedGenres}
          setSelectedParents={setSelectedGenreParents}
          setSelectedChildren={setSelectedGenres}
        />
      </div>
      {activeSearch ? (
        <div className={styles.searchStatus}>
          <div className={styles.totalResults}>{total} results for</div>
          <div className={styles.pillContainer}>
            {term && (
              <span className={styles.tag}>
                {term}{" "}
                <Image
                  src={clearSymbol}
                  alt="clear symbol"
                  className={styles.removeTagButton}
                  onClick={() => setTerm("")}
                />
              </span>
            )}
            {filters.map((tag) => {
              const isGenre =
                selectedGenreParents.includes(tag) ||
                selectedGenres.includes(tag)
              const isWorkField = selectedWorkFields.includes(tag)
              return (
                <div
                  key={tag}
                  className={`${styles.tag} ${isGenre ? styles.genreTag : ""} ${isWorkField ? styles.workFieldTag : ""}`}
                >
                  <span>{tag}</span>
                  <Image
                    src={clearSymbol}
                    alt="clear symbol"
                    className={styles.removeTagButton}
                    onClick={() => removeFilter(tag)}
                  />
                </div>
              )
            })}
          </div>
          <button className={styles.clearButton} onClick={clearAllFilters}>
            clear all filters
          </button>
          <div className={styles.pageSizeContainer}>
            show:{" "}
            <PageSizeSelector pageSize={pageSize} setPageSize={setPageSize} />
          </div>
        </div>
      ) : null}
      <div>
        {searchResults.size > 0 && <SearchResultList results={searchResults} />}
      </div>
      {pages > 1 && (
        <Pager
          pages={pages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}
    </div>
  )
}

export default MemberSearch
