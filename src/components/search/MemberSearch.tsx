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
import classnames from "classnames"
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

// shown when the search route answers with something other than results: a
// failing query, or no answer at all. the route's own message carries a
// reference code, so this is only the fallback for when there is no body to read.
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

  // page parameters
  const searchParams = useSearchParams()

  // component props
  const { availableLocations, availableGenres, availableWorkFields } = props

  // component state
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
  const [total, setTotal] = useState<number>(0)
  const [searchResults, setSearchResults] = useState<Map<string, Member>>(
    new Map()
  )
  const [source, setSource] = useState<"interaction" | "params">("params")
  const [searchError, setSearchError] = useState<string>()

  // derived values
  const isLoggedIn = status === "authenticated"
  const pages = useMemo(
    () => (pageSize === "all" ? 0 : Math.ceil(total / pageSize)),
    [pageSize, total]
  )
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

  // effects

  // initialize from url parameters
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

  // reset the pager when the search parameters change
  // lest one be lost on an empty page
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

  // execute the search when search or paging parameters change and push the
  // search url to the router
  useEffect(() => {
    const offset = pageSize === "all" ? 0 : currentPage * pageSize
    const limit = pageSize === "all" ? 0 : pageSize
    const page = currentPage > 0 ? currentPage : undefined
    const order = sortOrder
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
      setSearchError(searchUnavailableError)
      return
    }

    // the body is read only once the status is known. a route that throws
    // answers with something that is not json, and parsing before this check
    // put that throw outside the try above, where nothing caught it: the
    // search failed twice over and said nothing either time.
    if (!response.ok) {
      const body = await response.json().catch(() => ({}))
      setSearchError(body.error ?? searchUnavailableError)
      return
    }

    // the body arrives after the headers, so an abort can land between the two
    // and cut the read in half. nobody reads the answer of a cancelled request,
    // so that is a silent return - anything else is a real failure and says so.
    let result
    try {
      result = await response.json()
    } catch (e: unknown) {
      if (e instanceof Error && e.name === "AbortError") {
        return
      }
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
    // apply search term cosmetics: remove leading space, shrink multiple spaces
    // to one
    setTerm(term.replaceAll(/ +/g, " ").trimLeft())
    // after some time without input remove any trailing spaces. the period
    // should provide enough time to put in any multi worded search terms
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
    <div className={classnames(styles.searchWrapper, styles.noFocus)}>
      {/* duration 0: it holds while the failure holds, rather than timing out
          and leaving the previous results on screen with nothing to explain
          them. */}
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
          placeholder="search for name, location, work field, or music genre"
          value={term}
          onChange={handleTermChange}
          type="full-width"
        />
      </div>
      {/* above the filter labels, and outside filtersWrapper: the z-index rules
          in search.module.scss address its children by nth-child, so an extra
          child here would shift all three panels. */}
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
          resultCount={total}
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
          resultCount={total}
          presentation="sheet"
          mode="filter"
        />
        <FilterTree
          title="music genre"
          availableFilters={availableGenres}
          isOpen={openFilterPanels.includes("genre")}
          toggleOpen={() => toggleOpenFilter("genre")}
          isParentSelectable={true}
          // the category-as-selectable-child now comes from the connected
          // getGenres query (emitted only when the bare category was actually
          // selected by a member), so the client no longer injects it — this
          // avoids offering a bare-category filter that would match nobody
          injectParentAsChildren={false}
          selectedParents={selectedGenreCategories.map((x) => x.slice(1, -1))}
          selectedChildren={selectedGenres}
          setSelectedParents={setGenreCategory}
          setSelectedChildren={handleFilterChange(setSelectedGenres)}
          resultCount={total}
          presentation="sheet"
          mode="filter"
        />
      </div>
      {activeSearch ? (
        <SearchStatus
          filters={filters}
          total={total}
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
        {searchResults.size > 0 && (
          <SearchResultList
            results={searchResults}
            isLoggedIn={isLoggedIn}
            toggleSortOrder={toggleSortOrder}
          />
        )}
      </div>
      {pages > 1 && (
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
