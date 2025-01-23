"use client"
import { useState, useEffect } from "react"
import styles from "./search.module.scss"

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
  const handleSelectBoxClick = (item: string, type: "parent" | "child") => {
    if (type === "parent") {
      setSelectedParents((prevParents) =>
        prevParents.includes(item)
          ? prevParents.filter((p) => p !== item)
          : [...prevParents, item]
      )

      const childGenres = genres[item]
      setSelectedChildren((prevChildren) => {
        if (selectedParents.includes(item)) {
          return prevChildren.filter((child) => !childGenres.includes(child))
        } else {
          return [
            ...prevChildren,
            ...childGenres.filter((child) => !prevChildren.includes(child)),
          ]
        }
      })
    } else if (type === "child") {
      const parent = Object.keys(genres).find((key) =>
        genres[key].includes(item)
      )
      if (!parent) return

      const allChildren = genres[parent]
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
      <div className={styles.genresContainer}>
        {Object.keys(genres).map((parentGenre) => (
          <div key={parentGenre}>
            {/* Parent Genre Div */}
            <div className={styles.parentContainer}>
              {/* Selection Box (Checkbox style) */}
              <div
                onClick={() => handleSelectBoxClick(parentGenre, "parent")}
                className={`${styles.selectionBox} ${selectedParents.includes(parentGenre) ? styles.selected : ""}`}
              ></div>

              {/* Parent Genre Name */}
              <div
                onClick={() => handleParentClick(parentGenre)}
                className={`${styles.genreItem}`}
              >
                {parentGenre}
              </div>

              {/* Dropdown Arrow */}
              <div
                onClick={() => handleParentClick(parentGenre)}
                className={`${styles.arrow} ${openParents.includes(parentGenre) ? styles.rotated : ""}`}
              >
                &#9660; {/* Down arrow symbol */}
              </div>
            </div>

            {/* Dropdown with all child genres */}
            <div
              className={`${styles.dropdown} ${openParents.includes(parentGenre) ? styles.open : ""}`}
            >
              {genres[parentGenre].map((child) => (
                <div key={child} className={styles.childContainer}>
                  {/* Selection Box (Checkbox style) */}
                  <div
                    onClick={() => handleSelectBoxClick(child, "child")}
                    className={`${styles.selectionBox} ${selectedChildren.includes(child) ? styles.selected : ""}`}
                  ></div>

                  {/* Child Genre Name */}
                  <div
                    onClick={() => handleSelectBoxClick(child, "child")}
                    className={`${styles.genreItem} ${selectedChildren.includes(child) ? styles.selected : ""}`}
                  >
                    {child}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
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
