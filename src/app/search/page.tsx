"use client"
import { useState, useEffect } from "react"
import styles from "./search.module.scss"
import SearchInput from "../components/search/SearchInput"
import DropdownField from "../components/search/DropdownField"


const SearchPage = () => {
  type Genres = { [key: string]: string[] }
  type WorkFields = { [key: string]: string[] }
  type IncomingData = {
    genres: Record<string, string[]>
  }
  type DividedData = {
    genres: Record<string, string[]>
    workFields: Record<string, string[]>
  }

  const [selectedParents, setSelectedParents] = useState<string[]>([])
  const [selectedChildren, setSelectedChildren] = useState<string[]>([])
  const [genres, setGenres] = useState<Genres>({})
  const [workfields, setWorkFields] = useState<WorkFields>({})
  const [openParents, setOpenParents] = useState<string[]>([]) // Tracks multiple open parents
  const [locationSearch, setLocationSearch] = useState<string>("");
  const [genreSearch, setGenreSearch] = useState<string>("");
  const [workFieldSearch, setWorkFieldSearch] = useState<string>("");

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await fetch("/api/search/", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        })
        if (!response.ok) throw new Error("Failed to fetch genres")
        const data = await response.json()
        console.log("incoming data", data)
        divideObject(data)
      } catch (error) {
        console.error("Error fetching genres:", error)
      }
    }

    fetchGenres()
  }, [])

  const handleGenreSearchChange = (value: string) => {
    setLocationSearch(value);
    console.log("Location search input changed:", value);

  };

  const divideObject = (data: IncomingData): DividedData => {
    const workFieldsParent = data.genres["work field"]
    const workFields: Record<string, string[]> = {}
    const genres: Record<string, string[]> = {}

    for (const [key, value] of Object.entries(data.genres)) {
      if (key === "work field") {
        continue // Skip the "work field" key itself
      }
      if (workFieldsParent.includes(key)) {
        workFields[key] = value // Add to working fields
      } else {
        genres[key] = value // Add to genres
      }
    }
    console.log("Genres:", genres)
    console.log("Working Fields:", workFields)
    setGenres(genres)
    setWorkFields(workFields)
    return { genres, workFields }
  }

  // Toggle the selection box color and handle child selection logic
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

  // Handle toggling dropdown visibility for multiple parents
  const handleParentClick = (parent: string) => {
    setOpenParents(
      (prev) =>
        prev.includes(parent)
          ? prev.filter((p) => p !== parent) // Close parent if already open
          : [...prev, parent] // Open parent if not already open
    )
  }

  return (
    <div>
    <SearchInput
        placeholder="Search for genres or workfields..."
        value={genreSearch} // Controlled input
        onChange={handleGenreSearchChange} // Update parent state
      />
      <div className={styles.dropdownWrapper}>
      {/* Locations dropdown placeholder  */}
      <div className={styles.dropdownContainer}>
        {Object.keys(genres).map((parentGenre) => (
          <DropdownField
            key={parentGenre}
            parent={parentGenre}
            children={genres[parentGenre]}
            isSelectedParent={selectedParents.includes(parentGenre)}
            isOpen={openParents.includes(parentGenre)}
            selectedChildren={selectedChildren}
            onParentSelect={(parent) =>
              handleSelectBoxClick(parent, "parent", "genres")
            }
            onChildSelect={(child) =>
              handleSelectBoxClick(child, "child", "genres")
            }
            onParentToggle={(parent) => handleParentClick(parent)}
          />
        ))}
      </div>

      {/* Genre dropdown */}
      <div className={styles.dropdownContainer}>
        {Object.keys(genres).map((parentGenre) => (
          <DropdownField
            key={parentGenre}
            parent={parentGenre}
            children={genres[parentGenre]}
            isSelectedParent={selectedParents.includes(parentGenre)}
            isOpen={openParents.includes(parentGenre)}
            selectedChildren={selectedChildren}
            onParentSelect={(parent) =>
              handleSelectBoxClick(parent, "parent", "genres")
            }
            onChildSelect={(child) =>
              handleSelectBoxClick(child, "child", "genres")
            }
            onParentToggle={(parent) => handleParentClick(parent)}
          />
        ))}
      </div>

      {/* Workfield dropdown */}
      <div className={styles.dropdownContainer}>
        {Object.keys(workfields).map((parentWorkfield) => (
          <DropdownField
            key={parentWorkfield}
            parent={parentWorkfield}
            children={workfields[parentWorkfield]}
            isSelectedParent={selectedParents.includes(parentWorkfield)}
            isOpen={openParents.includes(parentWorkfield)}
            selectedChildren={selectedChildren}
            onParentSelect={(parent) =>
              handleSelectBoxClick(parent, "parent", "workfields")
            }
            onChildSelect={(child) =>
              handleSelectBoxClick(child, "child", "workfields")
            }
            onParentToggle={(parent) => handleParentClick(parent)}
          />
        ))}
      </div>
      </div>

      <div>
        <h3>Selected Parents:</h3>
        <ul>
          {selectedParents.map((parent, index) => (
            <li key={index}>{parent}</li>
          ))}
        </ul>
      </div>

      <div>
        <h3>Selected Children:</h3>
        <ul>
          {selectedChildren.map((child, index) => (
            <li key={index}>{child}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default SearchPage
