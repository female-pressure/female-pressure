"use client"

import type {
  Continent,
  Genres,
  Member,
  PageSize,
  WorkFields,
  SortOrder,
  UnavailableFilter,
} from "@/interfaces/models/search"

import { useState, useEffect, useMemo, useRef } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useSession } from "@/lib/auth-client"
import {
  encodeSearchParameters,
  isSearchTerm,
  parseSearchParameters,
} from "@/lib/search"
import { useClickOutside } from "@/hooks/useClickOutside"
import FilterTree from "./FilterTree"
import LocationFilterTree from "./LocationFilterTree"
import SearchInput from "./SearchInput"
import Pager from "./Pager"
import SearchResultList from "./SearchResultList"
import SearchStatus from "./SearchStatus"
import FlashMessage from "@/components/shared/FlashMessage"

import styles from "./search.module.scss"

type FilterPanel = "genre" | "work field" | "location"

interface Props {
  availableGenres: Genres
  availableWorkFields: WorkFields
  availableLocations: { continents: Continent[] }
  unavailableFilters: UnavailableFilter[]
}

// for an answer that is not results: the route's own message carries a
// reference code, so this is the fallback when there is no body to read
const searchUnavailableError =
  "the search is not available right now, please try again in a moment"

const DEFAULT_PAGE_SIZE = 10
const DEBOUNCE_MS = 2000

const MemberSearch = (props: Props) => {
  const router = useRouter()
  const { status } = useSession()
  const previousController = useRef<AbortController | null>(null)
  const dropdownContainerRef = useRef<HTMLDivElement>(null)
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined)

  const searchParams = useSearchParams()

  const { availableLocations, availableGenres, availableWorkFields } = props

  const [selectedContinents, setSelectedContinents] = useState<string[]>([])
  const [selectedCountries, setSelectedCountries] = useState<string[]>([])
  const [selectedCities, setSelectedCities] = useState<string[]>([])
  const [selectedGenreCategories, setSelectedGenreCategories] = useState<
    string[]
  >([])
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])
  const [selectedWorkFields, setSelectedWorkFields] = useState<string[]>([])
  const [openFilterPanels, setOpenFilterPanels] = useState<FilterPanel[]>([])
  const [pageSize, setPageSize] = useState<PageSize>(DEFAULT_PAGE_SIZE)
  const [currentPage, setCurrentPage] = useState(0)
  const [sortOrder, setSortOrder] = useState<SortOrder>()
  const [term, setTerm] = useState<string>("")
  // undefined until the first answer
  const [total, setTotal] = useState<number>()
  const [searchFailed, setSearchFailed] = useState(false)
  const [searchResults, setSearchResults] = useState<Map<string, Member>>(
    new Map()
  )
  const [source, setSource] = useState<"interaction" | "params">("params")
  const [searchError, setSearchError] = useState<string>()

  const isLoggedIn = status === "authenticated"
  const pages = useMemo(
    () => (pageSize === "all" ? 0 : Math.ceil((total ?? 0) / pageSize)),
    [pageSize, total]
  )
  const shownTotal = searchFailed ? undefined : total
  const filters = [
    ...selectedContinents,
    ...selectedCountries,
    ...selectedCities,
    ...selectedWorkFields,
    ...selectedGenreCategories,
    ...selectedGenres,
  ]
  const activeSearch =
    isSearchTerm(term) ||
    selectedGenres.length > 0 ||
    selectedGenreCategories.length > 0 ||
    selectedWorkFields.length > 0 ||
    selectedContinents.length > 0 ||
    selectedCountries.length > 0 ||
    selectedCities.length > 0

  useEffect(() => {
    const initialSearchState = parseSearchParameters(searchParams)
    setSource("params")
    setSelectedContinents(initialSearchState.selectedContinents)
    setSelectedCountries(initialSearchState.selectedCountries)
    setSelectedCities(initialSearchState.selectedCities)
    setSelectedGenreCategories(initialSearchState.selectedGenreCategories)
    setSelectedGenres(initialSearchState.selectedGenres)
    setSelectedWorkFields(initialSearchState.selectedWorkFields)
    setCurrentPage(initialSearchState.page || 0)
    setPageSize(initialSearchState.pageSize || 10)
    setTerm(initialSearchState.term)
    setSortOrder(initialSearchState.order)
  }, [])

  // lest the pager be left on an empty page
  useEffect(() => {
    if (source === "params") {
      return
    }
    setCurrentPage(0)
  }, [
    source,
    term,
    selectedGenreCategories,
    selectedGenres,
    selectedWorkFields,
    selectedContinents,
    selectedCountries,
    selectedCities,
  ])

  useClickOutside(
    [dropdownContainerRef],
    [() => setOpenFilterPanels([])],
    [openFilterPanels.length > 0]
  )

  useEffect(() => {
    const offset = pageSize === "all" ? 0 : currentPage * pageSize
    const limit = pageSize === "all" ? 0 : pageSize
    const page = currentPage > 0 ? currentPage : undefined
    const order = sortOrder
    if (activeSearch) {
      search(
        term,
        selectedGenreCategories,
        [...selectedGenreCategories, ...selectedGenres],
        selectedWorkFields,
        [selectedContinents, selectedCountries, selectedCities],
        offset,
        limit,
        order
      )
    } else {
      previousController.current?.abort()
      setSearchResults(new Map())
      setTotal(undefined)
    }
    const params = encodeSearchParameters(
      {
        selectedContinents,
        selectedCountries,
        selectedCities,
        selectedGenreCategories,
        selectedGenres,
        selectedWorkFields,
        term,
        page,
        pageSize,
        order,
      },
      DEFAULT_PAGE_SIZE
    ).toString()
    router.push(`/search?${params}`, { scroll: false })
  }, [
    term,
    selectedContinents,
    selectedCountries,
    selectedCities,
    selectedGenreCategories,
    selectedGenres,
    selectedWorkFields,
    currentPage,
    pageSize,
    sortOrder,
  ])

  const toggleSortOrder = () =>
    setSortOrder(sortOrder === "bookmarked" ? undefined : "bookmarked")

  async function search(
    term: string,
    genreCategoryFilters: string[],
    genreFilters: string[],
    workfieldFilters: string[],
    locationFilters: [string[], string[], string[]],
    offset: number,
    limit: number,
    order: SortOrder | undefined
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
    setSearchFailed(false)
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
          genreCategoryFilters: genreCategoryFilters.map((x) => x.slice(1, -1)),
          genreFilters,
          workfieldFilters,
          locationFilters,
          offset,
          limit,
          order,
        }),
      })
    } catch (e: unknown) {
      if (e instanceof Error && e.name === "AbortError") {
        return
      }
      setSearchFailed(true)
      setSearchError(searchUnavailableError)
      return
    }

    // read the body only once the status is known: a route that throws answers
    // with something that is not json
    if (!response.ok) {
      const body = await response.json().catch(() => ({}))
      setSearchFailed(true)
      setSearchError(body.error ?? searchUnavailableError)
      return
    }

    // an abort can land between headers and body and cut the read in half;
    // nobody reads a cancelled answer, so that returns silently
    let result
    try {
      result = await response.json()
    } catch (e: unknown) {
      if (e instanceof Error && e.name === "AbortError") {
        return
      }
      setSearchFailed(true)
      setSearchError(searchUnavailableError)
      return
    }
    setSearchError(undefined)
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
    setSelectedGenreCategories([])
    setSelectedWorkFields([])
    setSelectedContinents([])
    setSelectedCountries([])
    setSelectedCities([])
    setTerm("")
    setPageSize(DEFAULT_PAGE_SIZE)
  }

  const removeFilter = (filter: string) => {
    const remove = (prev: string[]) => prev.filter((item) => item !== filter)
    setSelectedGenreCategories(remove)
    setSelectedGenres(remove)
    setSelectedWorkFields(remove)
    setSelectedContinents(remove)
    setSelectedCountries(remove)
    setSelectedCities(remove)
  }

  const handleTermChange = (term: string) => {
    setSource("interaction")
    setTerm(term.replaceAll(/ +/g, " ").trimLeft())
    // trailing spaces go only after a pause, so multi-word terms can be typed
    clearTimeout(timeout.current)
    timeout.current = setTimeout(() => setTerm(term.trimRight()), DEBOUNCE_MS)
  }

  const handleFilterChange =
    (setter: (value: string[]) => void) => (value: string[]) => {
      setSource("interaction")
      setter(value)
    }

  const setGenreCategory = (value: string[]) => {
    setSource("interaction")
    setSelectedGenreCategories(value.map((v) => `[${v}]`))
  }

  return (
    <div className={styles.searchWrapper}>
      {/* duration 0: it holds as long as the failure does, instead of timing
          out and leaving the old results unexplained */}
      <FlashMessage
        isVisible={!!searchError}
        variant="error"
        duration={0}
        callback={() => setSearchError(undefined)}
      >
        {searchError}
      </FlashMessage>{" "}
      <div className={styles.topSearch}>
        <SearchInput
          autoFocus
          placeholder="search by name, location, work field, or music genre"
          value={term}
          onChange={handleTermChange}
          type="full-width"
        />
      </div>
      {/* outside filtersWrapper: its z-index rules address children by
          nth-child, so one more child would shift all three panels */}
      {props.unavailableFilters.length > 0 && (
        <div className={styles.filterErrors}>
          {props.unavailableFilters.map(({ title, reference }) => (
            <p key={title}>
              the {title} filter could not be loaded [code {reference}]
            </p>
          ))}
        </div>
      )}
      <div className={styles.filtersWrapper} ref={dropdownContainerRef}>
        <LocationFilterTree
          title="location"
          availableLocations={availableLocations}
          isOpen={openFilterPanels.includes("location")}
          toggleOpen={() => toggleOpenFilter("location")}
          selectedCities={selectedCities}
          selectedCountries={selectedCountries}
          selectedContinents={selectedContinents}
          setSelectedCities={handleFilterChange(setSelectedCities)}
          setSelectedCountries={handleFilterChange(setSelectedCountries)}
          setSelectedContinents={handleFilterChange(setSelectedContinents)}
          resultCount={shownTotal}
          presentation="sheet"
        />
        <FilterTree
          title="work field"
          availableFilters={availableWorkFields}
          isOpen={openFilterPanels.includes("work field")}
          toggleOpen={() => toggleOpenFilter("work field")}
          isParentSelectable={false}
          selectedParents={[]}
          selectedChildren={selectedWorkFields}
          setSelectedParents={() => {}}
          setSelectedChildren={handleFilterChange(setSelectedWorkFields)}
          resultCount={shownTotal}
          presentation="sheet"
          mode="filter"
        />
        <FilterTree
          title="music genre"
          availableFilters={availableGenres}
          isOpen={openFilterPanels.includes("genre")}
          toggleOpen={() => toggleOpenFilter("genre")}
          isParentSelectable={true}
          // the query emits a category only when somebody picked it; injecting
          // one could offer a filter that matches nobody
          injectParentAsChildren={false}
          selectedParents={selectedGenreCategories.map((x) => x.slice(1, -1))}
          selectedChildren={selectedGenres}
          setSelectedParents={setGenreCategory}
          setSelectedChildren={handleFilterChange(setSelectedGenres)}
          resultCount={shownTotal}
          presentation="sheet"
          mode="filter"
        />
      </div>
      {activeSearch ? (
        <SearchStatus
          filters={filters}
          total={shownTotal}
          searchFailed={searchFailed}
          term={term}
          selectedContinents={selectedContinents}
          selectedCountries={selectedCountries}
          selectedCities={selectedCities}
          selectedGenreCategories={selectedGenreCategories}
          selectedGenres={selectedGenres}
          selectedWorkFields={selectedWorkFields}
          setTerm={setTerm}
          availableLocations={availableLocations}
          clearAllFilters={clearAllFilters}
          removeFilter={removeFilter}
          pageSize={pageSize}
          setPageSize={setPageSize}
          isLoggedIn={isLoggedIn}
          toggleSortOrder={toggleSortOrder}
        />
      ) : null}
      <div>
        {activeSearch && searchResults.size > 0 && (
          <SearchResultList
            results={searchResults}
            isLoggedIn={isLoggedIn}
            toggleSortOrder={toggleSortOrder}
          />
        )}
      </div>
      {activeSearch && pages > 1 && (
        <>
          <Pager
            pages={pages}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
          <div
            className={styles.showAllPagesBtn}
            onClick={() => setPageSize("all")}
          >
            show all
          </div>
        </>
      )}
    </div>
  )
}

export default MemberSearch
