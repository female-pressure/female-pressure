"use client"

import type { Genres, Member, WorkFields } from "@/interfaces/models/search"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import FilterTree from "../components/search/FilterTree"
import SearchInput from "../components/search/SearchInput"
import styles from "./search.module.scss"

type FilterPanel = "genre" | "work field" | "location"

const SearchPage = () => {
  const [availableGenres, setAvailableGenres] = useState<Genres>({})
  const [selectedGenreParents, setSelectedGenreParents] = useState<string[]>([])
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])
  const [availableWorkFields, setAvailableWorkFields] = useState<WorkFields>({})
  const [selectedWorkFields, setSelectedWorkFields] = useState<string[]>([])
  const [term, setTerm] = useState<string>("")
  const [searchResults, setSearchResults] = useState<Map<string, Member>>(
    new Map()
  )
  const [total, setTotal] = useState<number>(0)
  const [openFilterPanels, setOpenFilterPanels] = useState<FilterPanel[]>([])
  const previousController = useRef<AbortController | null>(null)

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

  useEffect(() => {
    search(
      term,
      [...selectedGenreParents, ...selectedGenres],
      selectedWorkFields
    )
  }, [term, selectedGenreParents, selectedGenres, selectedWorkFields])

  async function search(
    term: string,
    genreFilters: string[],
    workfieldFilters: string[]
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
        body: JSON.stringify({ term, genreFilters, workfieldFilters }),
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

  const toggleOpenFilter = (filter: FilterPanel) => {
    setOpenFilterPanels((prev) =>
      prev.includes(filter)
        ? prev.filter((p) => p !== filter)
        : [...prev, filter]
    )
  }

  return (
    <section>
      <h1>member search</h1>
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
      </div>

      <div>
        {searchResults.size > 0 ? (
          <div className={styles.tableContainer}>
            <div>
              {total} results for {term}
              {[
                ...selectedGenreParents,
                ...selectedGenres,
                ...selectedWorkFields,
              ].map((f) => (
                <span key={f}>&nbsp;{f}</span>
              ))}
            </div>
            <div className={styles.tableHeader}>
              <div className={styles.tableRow}>
                <div className={styles.tableCell}>name</div>
                <div className={styles.tableCell}>location</div>
                <div className={styles.tableCell}>work field</div>
                <div className={styles.tableCell}>genre</div>
              </div>
            </div>
            <div className={styles.tableBody}>
              {Array.from(searchResults.entries()).map(([slug, member]) => (
                <div key={slug} className={styles.tableRow}>
                  <div className={styles.tableCell}>
                    <div>
                      <Link href={`/p/${member.slug}`}>{member.name}</Link>
                    </div>
                    {member.aliases && <div>{member.aliases.join(", ")}</div>}
                    {member.bands && <div>{member.bands.join(", ")}</div>}
                  </div>
                  <div className={styles.tableCell}>
                    <div>{member.primary_location}</div>
                    <div>{member.secondary_location}</div>
                  </div>
                  <div className={styles.tableCell}>
                    {(member.workfields || []).map((field, index) => (
                      <div key={index}>
                        <span className={styles.fieldCell}>{field}</span>
                        {index !== (member.workfields || []).length - 1 && ", "}
                      </div>
                    ))}
                  </div>
                  <div className={styles.tableCell}>
                    {(member.musicgenres || []).map((genre, index) => (
                      <div key={index}>
                        <span className={styles.genreCell}>{genre}</span>
                        {index !== (member.musicgenres || []).length - 1 &&
                          ", "}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p>No results found</p>
        )}
      </div>
    </section>
  )
}

export default SearchPage
