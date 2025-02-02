"use client"

import type {
  Genres,
  Member,
  PageSize,
  WorkFields,
} from "@/interfaces/models/search"

import { useState, useEffect, useRef } from "react"
import FilterTree from "./FilterTree"
import SearchInput from "./SearchInput"
import Pager from "./Pager"
import PageSizeSelector from "./PageSizeSelector"
import SearchResultList from "./SearchResultList"
import styles from "./search.module.scss"

type FilterPanel = "genre" | "work field" | "location"

const DEFAULT_PAGE_SIZE = 10

const MemberSearch = () => {
  const previousController = useRef<AbortController | null>(null)
  const [availableGenres, setAvailableGenres] = useState<Genres>({})
  const [selectedGenreParents, setSelectedGenreParents] = useState<string[]>([])
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])
  const [availableWorkFields, setAvailableWorkFields] = useState<WorkFields>({})
  const [selectedWorkFields, setSelectedWorkFields] = useState<string[]>([])
  const [openFilterPanels, setOpenFilterPanels] = useState<FilterPanel[]>([])
  const [pageSize, setPageSize] = useState<PageSize>(DEFAULT_PAGE_SIZE)
  const [currentPage, setCurrentPage] = useState(0)
  const [term, setTerm] = useState<string>("")
  const [total, setTotal] = useState<number>(0)
  const [searchResults, setSearchResults] = useState<Map<string, Member>>(
    new Map()
  )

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

  // fetch available genres and workfields
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await fetch("/api/search/genres/", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        })
        if (!response.ok) throw new Error("Failed to fetch genres")
        const data = await response.json()
        setAvailableGenres(data.genres)
        setAvailableWorkFields(data.workFields)
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Error fetching genres:", error)
      }
    }

    fetchGenres()
  }, [])

  // if the search parameters change, reset the pager or one may be lost on an
  // empty page
  useEffect(() => {
    setCurrentPage(0)
  }, [term, selectedGenreParents, selectedGenres, selectedWorkFields])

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

  return (
    <div className={styles.searchWrapper}>
      <div className={styles.topSearch}>
        <SearchInput
          placeholder="search for name, location, work field, or genre"
          value={term}
          onChange={setTerm}
        />
      </div>

      <div className={styles.filtersWrapper}>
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
          title="genre"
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

      {searchResults.size > 0 ? (
        <div className={styles.searchStatus}>
          <div className={styles.tagLine}>
            {total} results for
            {term && <span className={styles.tag}>{term}</span>}
            {filters.map((f) => (
              <span key={f} className={styles.tag}>
                &nbsp;{f}
              </span>
            ))}
          </div>
          <button className={styles.clearButton} onClick={clearAllFilters}>
            clear all filters
          </button>
          <div>
            show:{" "}
            <PageSizeSelector pageSize={pageSize} setPageSize={setPageSize} />
          </div>
        </div>
      ) : null}

      <div>
        {searchResults.size > 0 ? (
          <SearchResultList results={searchResults} />
        ) : (
          activeSearch && <p>No results found</p>
        )}
      </div>

      {pages > 1 ? (
        <Pager
          pages={pages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      ) : undefined}
    </div>
  )
}

export default MemberSearch
