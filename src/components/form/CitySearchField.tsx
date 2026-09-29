"use client"

import { useRef, useState } from "react"

import LocationSearchField from "@/components/form/LocationSearchField"
import { useClickOutside } from "@/hooks/useClickOutside"
import MaskedIcon from "@/components/shared/MaskedIcon"
import xSymbol from "../../../public/symbols/xSymbol.svg"
import styles from "./CitySearchField.module.scss"

type Props = {
  value: string
  onChange: (city: string) => void
  placeholder?: string
}

// single-city wrapper around the profile-settings LocationSearchField:
// search the geo catalog until a city is picked, then show the selection
// with a clear button. catalog-only — the value is only set on selection.
const CitySearchField = ({
  value,
  onChange,
  placeholder = "search for a city",
}: Props) => {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  useClickOutside(
    [containerRef],
    [() => setIsDropdownOpen(false)],
    [isDropdownOpen]
  )

  if (value) {
    return (
      <div className={styles.selectedCity}>
        <span>{value}</span>
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="clear city"
        >
          <MaskedIcon
            src={xSymbol}
            alt="clear city"
            size={18}
            color="var(--fp-accent-text, var(--fp-teal))"
          />
        </button>
      </div>
    )
  }

  return (
    <LocationSearchField
      ref={containerRef}
      locations={[]}
      setLocations={(locations) => {
        const selected = locations[locations.length - 1]
        onChange(selected ? selected.name : "")
        setIsDropdownOpen(false)
      }}
      isDropdownOpen={isDropdownOpen}
      setIsDropdownOpen={setIsDropdownOpen}
      placeholder={placeholder}
    />
  )
}

export default CitySearchField
