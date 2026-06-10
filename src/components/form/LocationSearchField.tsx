import type { Location } from "@/interfaces/models/search"

import classnames from "classnames"
import MaskedIcon from "@/components/shared/MaskedIcon"
import { useEffect, useRef, useState } from "react"
import searchIcon from "../../../public/symbols/searchIcon.svg"

import styles from "./LocationSearchField.module.scss"
import formStyles from "./Form.module.scss"

interface Props {
  locations: Array<{ geo_id: string; name: string }>
  setLocations: (locations: Array<{ geo_id: string; name: string }>) => void
  isDropdownOpen: boolean
  setIsDropdownOpen: (isDropdownOpen: boolean) => void
  placeholder: string
  ref: React.RefObject<HTMLDivElement | null>
  hasError?: boolean
  disabled?: boolean
}

const LocationSearchField = (props: Props) => {
  const previousController = useRef<AbortController | null>(null)
  const activeIndexRef = useRef<HTMLDivElement | null>(null)
  const [term, setTerm] = useState("")
  const [locations, setLocations] = useState<Location[]>([])
  const [activeIndex, setActiveIndex] = useState(0)

  const handleLocationSelect = (geo_id: string, name: string) => {
    if (props.locations.map(({ geo_id }) => geo_id).includes(geo_id)) {
      return
    }
    props.setLocations([...props.locations, { geo_id, name }])
    setLocations([])
    setTerm("")
  }

  const handleKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (locations.length < 1) {
      return
    }

    if (e.key === "Enter" || e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault()
    }

    if (e.key === "Escape") {
      setTerm("")
      props.setIsDropdownOpen(false)
    }
    if (e.key === "ArrowUp") {
      if (activeIndex <= 1) {
        return
      }
      setActiveIndex(activeIndex - 1)
    }
    if (e.key === "ArrowDown") {
      if (activeIndex >= locations.length - 1) {
        return
      }
      setActiveIndex(activeIndex + 1)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      if (activeIndex && locations[activeIndex]) {
        handleLocationSelect(
          locations[activeIndex].geo_id,
          locations[activeIndex].name
        )
      }
    }
  }

  const searchLocations = async (term: string) => {
    if (previousController.current) {
      try {
        previousController.current.abort()
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error(e)
      }
    }

    let response
    const controller = new AbortController()
    const signal = controller.signal
    previousController.current = controller
    try {
      response = await fetch(`/api/location-search`, {
        method: "POST",
        signal,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          term,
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

  useEffect(() => {
    if (!activeIndex || !activeIndexRef.current) {
      return
    }
    activeIndexRef.current.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    })
  }, [activeIndex])

  return (
    <div className={styles.locationInputContainer} ref={props.ref}>
      <input
        type="text"
        id="location"
        name="location"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        onFocus={() => props.setIsDropdownOpen(true)}
        onKeyUp={handleKeyUp}
        onKeyPress={handleKeyPress}
        onKeyDown={(e) => {
          // Prevent form submission on Enter key
          if (e.key === "Enter") {
            e.preventDefault()
          }
        }}
        className={classnames(
          formStyles.input,
          styles.inputWithIcon,
          props.hasError && formStyles.inputError
        )}
        autoComplete="off"
        placeholder={props.placeholder}
        disabled={props.disabled}
      />
      <MaskedIcon
        src={searchIcon}
        alt="search"
        width={18}
        height={18}
        color="var(--fp-accent-text, #3bc0a3)"
        className={classnames(styles.inputIcon, props.hasError && "errorIcon")}
        style={{ pointerEvents: "none" }}
      />

      {props.isDropdownOpen && locations.length > 0 && (
        <div
          className={classnames(styles.locationDropdown, styles.locationHigh)}
        >
          {locations.map(({ geo_id, name, country }, index) => (
            <div
              ref={activeIndex === index ? activeIndexRef : null}
              key={geo_id}
              className={classnames(
                styles.locationDropdownItem,
                activeIndex === index && styles.active
              )}
              onMouseDown={() => handleLocationSelect(geo_id, name)}
              onMouseOver={() => setActiveIndex(index)}
            >
              {name} – {country}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default LocationSearchField
