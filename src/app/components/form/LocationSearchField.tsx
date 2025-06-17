import Image from "next/image"
import { useEffect, useState } from "react"
import searchIcon from "../../../../public/symbols/searchIcon.svg"

import styles from "./LocationSearchField.module.scss"
import formStyles from "../../styles/form.module.scss"

interface Props {
  locations: Array<{ geo_id: string; name: string }>
  setLocations: (locations: Array<{ geo_id: string; name: string }>) => void
  isDropdownOpen: boolean
  setIsDropdownOpen: (isDropdownOpen: boolean) => void
  ref: React.RefObject<HTMLDivElement | null>
}

const LocationSearchField = (props: Props) => {
  const [term, setTerm] = useState("")
  const [locations, setLocations] = useState<
    Array<{ geo_id: string; name: string }>
  >([])

  const handleLocationSelect = (geo_id: string, name: string) => {
    if (props.locations.map(({ geo_id }) => geo_id).includes(geo_id)) {
      return
    }
    props.setLocations([...props.locations, { geo_id, name }])
    setLocations([])
    setTerm("")
  }

  const searchLocations = async (term: string) => {
    const response = await fetch(`/api/location-search`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        term,
      }),
    })
    if (!response.ok) {
      return
    }
    setLocations(await response.json())
  }

  useEffect(() => {
    if (term.length < 3) {
      setLocations([])
    }
    searchLocations(term)
  }, [term])

  return (
    <div className={styles.locationInputContainer} ref={props.ref}>
      <input
        type="text"
        id="location"
        name="location"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        onFocus={() => props.setIsDropdownOpen(true)}
        className={`${formStyles.input} ${styles.inputWithIcon}`}
        autoComplete="off"
        placeholder="search and select max. 3 cities"
        style={{
          paddingRight: 32,
        }}
        disabled={props.locations.length >= 3}
      />
      <Image
        src={searchIcon}
        alt="search"
        width={18}
        height={18}
        className={styles.inputIcon}
        style={{ pointerEvents: "none" }}
      />

      {props.isDropdownOpen && locations.length > 0 && (
        <div className={styles.locationDropdown}>
          {locations.map(({ geo_id, name }) => (
            <div
              key={geo_id}
              className={styles.locationDropdownItem}
              onMouseDown={() => handleLocationSelect(geo_id, name)}
            >
              {name}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default LocationSearchField
