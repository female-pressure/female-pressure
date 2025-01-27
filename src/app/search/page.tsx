"use client"
import { useState, useEffect } from "react"
import styles from "./search.module.scss"
import Image from "next/image"
import SearchInput from "../components/search/SearchInput"
import DropdownField from "../components/search/DropdownField"
import arrowDownIcon from "../../../public/symbols/arrow-down.svg"
import { locations } from "../../../db/dummyMembers"
import { members } from "../../../db/dummyMembers"

const SearchPage = () => {
  type Genres = { [key: string]: string[] }
  type WorkFields = { [key: string]: string[] }
  type LocationData = {
    [continent: string]: { [country: string]: { [city: string]: number } }
  }
  type IncomingData = { genres: Record<string, string[]> }

  const [genres, setGenres] = useState<Genres>({})
  const [workfields, setWorkFields] = useState<WorkFields>({})
  const [locations, setLocations] = useState<LocationData>({})

  const [filteredGenres, setFilteredGenres] = useState<Genres>({})
  const [filteredWorkfields, setFilteredWorkfields] = useState<WorkFields>({})
  const [filteredLocations, setFilteredLocations] = useState<LocationData>({})
  const [filteredMembers, setFilteredMembers] = useState(members)
  const [selectedParents, setSelectedParents] = useState<string[]>([])
  const [selectedChildren, setSelectedChildren] = useState<string[]>([])
  const [openParents, setOpenParents] = useState<string[]>([])
  const [generalSearch, setGeneralSearch] = useState<string>("")
  const [locationSearch, setLocationSearch] = useState<string>("")
  const [genreSearch, setGenreSearch] = useState<string>("")
  const [workFieldSearch, setWorkFieldSearch] = useState<string>("")
  const [openFilterWrappers, setOpenFilterWrappers] = useState<string[]>([])

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await fetch("/api/search/genres/", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        })
        if (!response.ok) throw new Error("Failed to fetch genres")
        const data = await response.json()
        setGenres(data.genres)
        setFilteredGenres(data.genres)
        setWorkFields(data.workFields)
        setFilteredWorkfields(data.workFields)

        //divideObject(data)
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Error fetching genres:", error)
      }
    }

    fetchGenres()
  }, [])

  const applyFilters = () => {
    let filtered = members.filter((member) => {
      const memberValues = [
        member.display_name.toLowerCase(),
        member.location.toLowerCase(),
        ...member.musicgenres.map((genre) => genre.toLowerCase()),
        ...member.workfields.map((field) => field.toLowerCase()),
      ]

      // Check general search
      const generalMatch = generalSearch
        ? memberValues.some((value) =>
            value.includes(generalSearch.toLowerCase())
          )
        : true

      // Check selected parents (genres or workfields)
      const parentMatch =
        selectedParents.length > 0
          ? selectedParents.some(
              (parent) =>
                member.musicgenres.includes(parent) ||
                member.workfields.includes(parent)
            )
          : true

      // Check selected children (genres or workfields)
      const childMatch =
        selectedChildren.length > 0
          ? selectedChildren.some(
              (child) =>
                member.musicgenres.includes(child) ||
                member.workfields.includes(child)
            )
          : true

      return generalMatch && parentMatch && childMatch
    })

    setFilteredMembers(filtered)
  }

  useEffect(() => {
    applyFilters()
  }, [selectedParents, selectedChildren, generalSearch])

  let incomingLocations = locations

  const divideObject = (data: IncomingData) => {
    const workFieldsParent = data.genres["work field"]
    const genres: Record<string, string[]> = {}
    const workfields: Record<string, string[]> = {}

    for (const [key, value] of Object.entries(data.genres)) {
      if (key === "work field" || "music genre") continue // Skip category title key itself
      if (workFieldsParent.includes(key)) {
        workfields[key] = value
      } else {
        genres[key] = value
      }
    }

    setGenres(genres)
    setWorkFields(workfields)
    setFilteredGenres(genres)
    setFilteredWorkfields(workfields)
  }

  const filterDropdown = (
    data: Record<string, string[]>,
    searchTerm: string
  ): Record<string, string[]> => {
    if (!searchTerm) return data
    const filtered: Record<string, string[]> = {}
    for (const [key, values] of Object.entries(data)) {
      if (
        key.toLowerCase().includes(searchTerm.toLowerCase()) ||
        values.some((value) =>
          value.toLowerCase().includes(searchTerm.toLowerCase())
        )
      ) {
        filtered[key] = values.filter((value) =>
          value.toLowerCase().includes(searchTerm.toLowerCase())
        )
      }
    }
    return filtered
  }

  const handleGeneralSearchChange = (value: string) => {
    setGeneralSearch(value)
  }

  const handleGenreSearchChange = (value: string) => {
    setGenreSearch(value)
    setFilteredGenres(filterDropdown(genres, value))
  }

  const handleWorkFieldSearchChange = (value: string) => {
    setWorkFieldSearch(value)
    setFilteredWorkfields(filterDropdown(workfields, value))
  }

  const handleSelectBoxClick = (
    item: string,
    type: "parent" | "child",
    category: "genres" | "workfields"
  ) => {
    const data = category === "genres" ? genres : workfields

    if (type === "parent") {
      setSelectedParents((prevParents) =>
        prevParents.includes(item)
          ? prevParents.filter((p) => p !== item)
          : [...prevParents, item]
      )

      const childItems = data[item]
      setSelectedChildren((prevChildren) => {
        if (selectedParents.includes(item)) {
          return prevChildren.filter((child) => !childItems.includes(child))
        } else {
          return [
            ...prevChildren,
            ...childItems.filter((child) => !prevChildren.includes(child)),
          ]
        }
      })
    } else if (type === "child") {
      const parent = Object.keys(data).find((key) => data[key].includes(item))
      if (!parent) return

      const allChildren = data[parent]
      setSelectedChildren((prevChildren) => {
        const isChildSelected = prevChildren.includes(item)
        const updatedChildren = isChildSelected
          ? prevChildren.filter((c) => c !== item)
          : [...prevChildren, item]

        const areAllChildrenSelected = allChildren.every((child) =>
          updatedChildren.includes(child)
        )
        setSelectedParents((prevParents) => {
          if (areAllChildrenSelected) {
            return prevParents.includes(parent)
              ? prevParents
              : [...prevParents, parent]
          } else {
            return prevParents.filter((p) => p !== parent)
          }
        })

        return updatedChildren
      })
    }
  }

  const handleParentToggle = (parent: string) => {
    setOpenParents((prev) =>
      prev.includes(parent)
        ? prev.filter((p) => p !== parent)
        : [...prev, parent]
    )
  }

  const handleFilterDropdownToggle = (filter: string) => {
    setOpenFilterWrappers((prev) =>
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
            value={generalSearch}
            onChange={handleGeneralSearchChange}
          />
        </div>

        <div className={styles.filtersWrapper}>
          <div className={styles.dropdownWrapper}>
            <div className={styles.topDropdownWrapper}>
              genres
              <Image
                className={`${styles.arrow} ${openFilterWrappers.includes("genres") ? styles.rotated180 : ""}`}
                onClick={() => handleFilterDropdownToggle("genres")}
                src={arrowDownIcon}
                alt="Arrow down icon"
                width={18}
                height={10}
              />
            </div>
            <div
              className={`${styles.filterBlock} ${openFilterWrappers.includes("genres") ? styles.open : ""}`}
            >
              <div style={{ borderBottom: "2px solid #3BC0A3" }}>
                <SearchInput
                  placeholder="search for a genre"
                  value={genreSearch}
                  onChange={handleGenreSearchChange}
                />
              </div>
              <div className={styles.dropdownContainer}>
                {Object.keys(filteredGenres).map((parentGenre) => (
                  <DropdownField
                    key={parentGenre}
                    parent={parentGenre}
                    children={filteredGenres[parentGenre]}
                    isSelectedParent={selectedParents.includes(parentGenre)}
                    isOpen={openParents.includes(parentGenre)}
                    selectedChildren={selectedChildren}
                    onParentSelect={(parent) =>
                      handleSelectBoxClick(parent, "parent", "genres")
                    }
                    onChildSelect={(child) =>
                      handleSelectBoxClick(child, "child", "genres")
                    }
                    onParentToggle={handleParentToggle}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className={styles.dropdownWrapper}>
            <div className={styles.topDropdownWrapper}>
              work field
              <Image
                className={`${styles.arrow} ${openFilterWrappers.includes("work field") ? styles.rotated180 : ""}`}
                onClick={() => handleFilterDropdownToggle("work field")}
                src={arrowDownIcon}
                alt="Arrow down icon"
                width={18}
                height={10}
              />
            </div>
            <div
              className={`${styles.filterBlock} ${openFilterWrappers.includes("work field") ? styles.open : ""}`}
            >
              <div style={{ borderBottom: "2px solid #3BC0A3" }}>
                <SearchInput
                  placeholder="search for a work field"
                  value={workFieldSearch}
                  onChange={handleWorkFieldSearchChange}
                />
              </div>
              <div className={styles.dropdownContainer}>
                {Object.keys(filteredWorkfields).map((parentWorkfield) => (
                  <DropdownField
                    key={parentWorkfield}
                    parent={parentWorkfield}
                    children={filteredWorkfields[parentWorkfield]}
                    isSelectedParent={selectedParents.includes(parentWorkfield)}
                    isOpen={openParents.includes(parentWorkfield)}
                    selectedChildren={selectedChildren}
                    onParentSelect={(parent) =>
                      handleSelectBoxClick(parent, "parent", "workfields")
                    }
                    onChildSelect={(child) =>
                      handleSelectBoxClick(child, "child", "workfields")
                    }
                    onParentToggle={handleParentToggle}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        {filteredMembers.length > 0 ? (
          filteredMembers.map((member) => (
            <div className={styles.tableContainer}>
              <div className={styles.tableHeader}>
                <div className={styles.tableRow}>
                  <div className={styles.tableCell}>name</div>
                  <div className={styles.tableCell}>location</div>
                  <div className={styles.tableCell}>work field</div>
                  <div className={styles.tableCell}>genre</div>
                </div>
              </div>
              <div className={styles.tableBody}>
                {filteredMembers.length > 0 ? (
                  filteredMembers.map((member) => (
                    <div key={member.slug} className={styles.tableRow}>
                      <div className={styles.tableCell}>
                        {member.display_name}
                      </div>
                      <div className={styles.tableCell}>{member.location}</div>
                      <div className={styles.tableCell}>
                        {member.workfields.map((field, index) => (
                          <>
                            <span key={index} className={styles.fieldCell}>
                              {field}
                            </span>
                            {index !== member.workfields.length - 1 && ", "}
                          </>
                        ))}
                      </div>
                      <div className={styles.tableCell}>
                        {member.musicgenres.map((genre, index) => (
                          <>
                            <span key={index} className={styles.genreCell}>
                              {genre}
                            </span>
                            {index !== member.musicgenres.length - 1 && ", "}
                          </>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className={styles.noResults}>No results found</div>
                )}
              </div>
            </div>
          ))
        ) : (
          <p>No results found</p>
        )}
      </div>
    </section>
  )
}

export default SearchPage
