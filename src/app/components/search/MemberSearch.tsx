"use client"

import type {
  Genres,
  Member,
  PageSize,
  WorkFields,
  Locations,
} from "@/interfaces/models/search"

import classnames from "classnames"
import { useState, useEffect, useMemo, useRef } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import {
  encodeSearchParameters,
  getCityName,
  getCountryName,
  getContinentName,
  parseSearchParameters,
} from "../../../lib/search"
import FilterTree from "./FilterTree"
import LocationFilterTree from "./LocationFilterTree"
import SearchInput from "./SearchInput"
import Pager from "./Pager"
import PageSizeSelector from "./PageSizeSelector"
import SearchResultList from "./SearchResultList"

import clearSymbol from "../../../../public/symbols/clearSymbol.svg"
import styles from "./search.module.scss"
import Image from "next/image"

type FilterPanel = "genre" | "work field" | "location"

interface Props {
  availableGenres: Genres
  availableWorkFields: WorkFields
  availableLocations: Locations
}

const DEFAULT_PAGE_SIZE = 10

const MemberSearch = (props: Props) => {
  // component parameters
  const router = useRouter()
  const searchParams = useSearchParams()
  const previousController = useRef<AbortController | null>(null)
  const dropdownContainerRef = useRef<HTMLDivElement>(null)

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
  const [term, setTerm] = useState<string>("")
  const [total, setTotal] = useState<number>(0)
  const [searchResults, setSearchResults] = useState<Map<string, Member>>(
    new Map()
  )

  // derived values
  const pages = useMemo(
    () => (pageSize > 0 ? Math.ceil(total / pageSize) : 0),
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
    term ||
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
    setSelectedContinents(initialSearchState.selectedContinents)
    setSelectedCountries(initialSearchState.selectedCountries)
    setSelectedCities(initialSearchState.selectedCities)
    setSelectedGenreCategories(initialSearchState.selectedGenreCategories)
    setSelectedGenres(initialSearchState.selectedGenres)
    setSelectedWorkFields(initialSearchState.selectedWorkFields)
    setCurrentPage(initialSearchState.page || 0)
    setTerm(initialSearchState.term)
  }, [])

  // reset the pager when the search parameters change
  // lest one be lost on an empty page
  useEffect(() => {
    setCurrentPage(0)
  }, [
    term,
    selectedGenreCategories,
    selectedGenres,
    selectedWorkFields,
    selectedContinents,
    selectedCountries,
    selectedCities,
  ])

  // close filter dropdowns if clicked outside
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

  // execute the search when search or paging parameters change and push the
  // search url to the router
  useEffect(() => {
    const offset = currentPage * pageSize
    const limit = pageSize
    const page = currentPage
    search(
      term,
      [...selectedGenreCategories, ...selectedGenres],
      selectedWorkFields,
      [selectedContinents, selectedCountries, selectedCities],
      offset,
      limit
    )
    const params = encodeSearchParameters({
      selectedContinents,
      selectedCountries,
      selectedCities,
      selectedGenreCategories,
      selectedGenres,
      selectedWorkFields,
      term,
      page,
    }).toString()
    router.push(`/search?${params}`)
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
  ])

  async function search(
    term: string,
    genreFilters: string[],
    workfieldFilters: string[],
    locationFilters: [string[], string[], string[]],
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
          locationFilters,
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
    setSelectedGenreCategories([])
    setSelectedWorkFields([])
    setSelectedContinents([])
    setSelectedCountries([])
    setSelectedCities([])
    setTerm("")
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

  return (
    <div className={styles.searchWrapper}>
      {" "}
      <div className={styles.topSearch}>
        <SearchInput
          placeholder="search for name, location, work field, or music genre"
          value={term}
          onChange={setTerm}
          type="full-width"
        />
      </div>
      <div className={styles.filtersWrapper} ref={dropdownContainerRef}>
        <LocationFilterTree
          title="location"
          availableLocations={availableLocations}
          isOpen={openFilterPanels.includes("location")}
          toggleOpen={() => toggleOpenFilter("location")}
          selectedCities={selectedCities}
          selectedCountries={selectedCountries}
          selectedContinents={selectedContinents}
          setSelectedCities={setSelectedCities}
          setSelectedCountries={setSelectedCountries}
          setSelectedContinents={setSelectedContinents}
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
          setSelectedChildren={setSelectedWorkFields}
        />
        <FilterTree
          title="music genre"
          availableFilters={availableGenres}
          isOpen={openFilterPanels.includes("genre")}
          toggleOpen={() => toggleOpenFilter("genre")}
          isParentSelectable={true}
          selectedParents={selectedGenreCategories}
          selectedChildren={selectedGenres}
          setSelectedParents={setSelectedGenreCategories}
          setSelectedChildren={setSelectedGenres}
        />
      </div>
      {activeSearch ? (
        <div className={styles.searchStatus}>
          <div className={styles.totalResults}>
            {total} result{total == 1 ? "" : "s"} for
          </div>
          <button className={styles.clearButton} onClick={clearAllFilters}>
            clear all filters
          </button>
          <div className={styles.pageSizeContainer}>
            show:{" "}
            <PageSizeSelector pageSize={pageSize} setPageSize={setPageSize} />
          </div>
          <div className={styles.pillContainer}>
            {term && (
              <div className={`${styles.tag} ${styles.textTag}`}>
                <span>{term} </span>
                <Image
                  src={clearSymbol}
                  alt="clear symbol"
                  className={styles.removeTagButton}
                  onClick={() => setTerm("")}
                />
              </div>
            )}
            {filters.map((tag) => {
              const isGenre =
                selectedGenreCategories.includes(tag) ||
                selectedGenres.includes(tag)
              const isWorkField = selectedWorkFields.includes(tag)
              const isCity = selectedCities.includes(tag)
              const isCountry = selectedCountries.includes(tag)
              const isContinent = selectedContinents.includes(tag)
              const isLocation = isCity || isCountry || isContinent
              const label = isCity
                ? getCityName(availableLocations, tag) || tag
                : isCountry
                  ? getCountryName(availableLocations, tag) || tag
                  : isContinent
                    ? getContinentName(availableLocations, tag) || tag
                    : tag
              return (
                <div
                  key={tag}
                  className={classnames(
                    styles.tag,
                    isGenre && styles.genreTag,
                    isWorkField && styles.workFieldTag,
                    isLocation && styles.locationTag
                  )}
                >
                  <span>{label}</span>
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
