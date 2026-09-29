import type { Location } from "@/interfaces/Location"

import classnames from "classnames"
import MaskedIcon from "@/components/shared/MaskedIcon"
import InputError from "./InputError"
import { useEffect, useRef, useState } from "react"
import searchIcon from "../../../public/symbols/searchIcon.svg"

import styles from "./LocationSearchField.module.scss"
import formStyles from "./Form.module.scss"

interface Props {
  locations: Array<{ geoId: string; name: string }>
  setLocations: (locations: Array<{ geoId: string; name: string }>) => void
  isDropdownOpen: boolean
  setIsDropdownOpen: (isDropdownOpen: boolean) => void
  placeholder: string
  ref: React.RefObject<HTMLDivElement | null>
  hasError?: boolean
  // the id of the message under the field, see fieldAria
  errorId?: string
  disabled?: boolean
  onType?: () => void
  // when given, the message is handed to the parent instead of being rendered
  // here - LocationsField puts it above its label group, which this component
  // sits below and cannot reach.
  onSearchError?: (message: string | null) => void
}

const LocationSearchField = (props: Props) => {
  const previousController = useRef<AbortController | null>(null)
  const activeIndexRef = useRef<HTMLDivElement | null>(null)
  const [term, setTerm] = useState("")
  const [locations, setLocations] = useState<Location[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [searchError, setSearchError] = useState<string | null>(null)

  const reportSearchError = (message: string | null) => {
    if (props.onSearchError) {
      props.onSearchError(message)
      return
    }
    setSearchError(message)
  }

  const handleLocationSelect = (geoId: string, name: string) => {
    if (props.locations.map(({ geoId }) => geoId).includes(geoId)) {
      return
    }
    props.setLocations([...props.locations, { geoId, name }])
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // prevent form submission on enter, and select the active result
    if (e.key === "Enter") {
      e.preventDefault()
      if (activeIndex && locations[activeIndex]) {
        handleLocationSelect(
          locations[activeIndex].geoId,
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

    // an empty dropdown reads as "no such place", so a failure has to say that
    // it is a failure. same shape as the member search.
    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as {
        reference?: string
      } | null
      reportSearchError(
        body?.reference
          ? `the location search is not available right now [code ${body.reference}]`
          : "the location search is not available right now"
      )
      return
    }
    // the body arrives after the headers, so an abort can land between the two
    // and cut the read in half. nobody reads the answer of a cancelled request,
    // so that is a silent return - anything else is a real failure and says so.
    let locations
    try {
      locations = await response.json()
    } catch (e: unknown) {
      if (e instanceof Error && e.name === "AbortError") {
        return
      }
      reportSearchError("the location search is not available right now")
      return
    }
    reportSearchError(null)
    setLocations(locations)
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
      {/* above the input rather than under it: the dropdown opens downwards
          over that space, and a flash would cover the form the member is
          filling in and come back on the next keystroke. skipped when the
          parent takes the message instead. */}
      {!props.onSearchError && searchError && (
        <InputError
          error={searchError}
          style={{ marginTop: 0, marginBottom: "0.5rem" }}
        />
      )}
      <input
        type="text"
        id="location"
        name="location"
        value={term}
        onChange={(e) => {
          setTerm(e.target.value)
          props.onType?.()
        }}
        onFocus={() => props.setIsDropdownOpen(true)}
        onKeyUp={handleKeyUp}
        onKeyDown={handleKeyDown}
        className={classnames(
          formStyles.input,
          styles.inputWithIcon,
          props.hasError && formStyles.inputError
        )}
        autoComplete="off"
        placeholder={props.placeholder}
        disabled={props.disabled}
        aria-invalid={props.hasError || undefined}
        aria-describedby={props.hasError ? props.errorId : undefined}
      />
      <MaskedIcon
        src={searchIcon}
        alt="search"
        width={18}
        height={18}
        color={
          props.hasError
            ? "var(--fp-error)"
            : "var(--fp-accent-text, var(--fp-teal))"
        }
        className={styles.inputIcon}
        style={{ pointerEvents: "none" }}
      />

      {props.isDropdownOpen && locations.length > 0 && (
        <div
          className={classnames(styles.locationDropdown, styles.locationHigh)}
        >
          {locations.map(({ geoId, name, country }, index) => (
            <div
              ref={activeIndex === index ? activeIndexRef : null}
              key={geoId}
              className={classnames(
                styles.locationDropdownItem,
                activeIndex === index && styles.active
              )}
              onMouseDown={() => handleLocationSelect(geoId, name)}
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
