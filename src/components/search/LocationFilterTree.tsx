import type { Continent } from "@/interfaces/models/search"

import { useEffect, useRef, useState } from "react"
import classnames from "classnames"
import Image from "next/image"
import MaskedIcon from "@/components/shared/MaskedIcon"
import { filterLocations } from "@/lib/search"
import IconButton from "@/components/shared/IconButton"
import SearchInput from "./SearchInput"
import { filterTreeKeyDown } from "./filterTreeKeys"
import DropdownField from "./DropdownField"
import RecursiveDropdownField from "./RecursiveDropdownField"
import closeIcon from "../../../public/symbols/xSymbol.svg"
import arrowDownIcon from "../../../public/symbols/arrow-down.svg"
import styles from "./search.module.scss"
import { useCoarsePointer } from "@/hooks/useCoarsePointer"

interface Props {
  title: "location"
  isOpen: boolean
  toggleOpen: () => void
  availableLocations: { continents: Continent[] }
  selectedContinents: string[]
  selectedCountries: string[]
  selectedCities: string[]
  setSelectedContinents: (selected: string[]) => void
  setSelectedCountries: (selected: string[]) => void
  setSelectedCities: (selected: string[]) => void
  resultCount?: number
  presentation?: "panel" | "sheet"
}

const LocationFilterTree = (props: Props) => {
  const isCoarsePointer = useCoarsePointer()
  const isSheet = props.presentation === "sheet"
  const [term, setTerm] = useState<string>("")
  const [openContinents, setOpenContinents] = useState<string[]>([])
  const [openCountries, setOpenCountries] = useState<string[]>([])
  const [isFocused, setIsFocused] = useState(false)
  const headerRef = useRef<HTMLButtonElement>(null)
  const [initialContinents, setInitialContinents] = useState<string[]>([])
  const [initialCountries, setInitialCountries] = useState<string[]>([])
  const [initialCities, setInitialCities] = useState<string[]>([])

  useEffect(() => {
    if (!props.isOpen) {
      setTerm("")
    }
  }, [props.isOpen])

  // remembered on open, so escape can revert to it
  useEffect(() => {
    if (props.isOpen) {
      setInitialContinents([...props.selectedContinents])
      setInitialCountries([...props.selectedCountries])
      setInitialCities([...props.selectedCities])
    }
  }, [props.isOpen])

  useEffect(() => {
    if (!isSheet) {
      return
    }

    if (props.isOpen) {
      document.body.classList.add("sheet-open")
    } else {
      document.body.classList.remove("sheet-open")
    }

    return () => {
      document.body.classList.remove("sheet-open")
    }
  }, [isSheet, props.isOpen])

  const handleParentToggle =
    (setOpenParents: typeof setOpenContinents | typeof setOpenCountries) =>
    (parent: string) =>
      setOpenParents((prev: string[]) =>
        prev.includes(parent)
          ? prev.filter((p) => p !== parent)
          : [...prev, parent]
      )

  const availableContinents = props.availableLocations.continents
  const availableCountries = availableContinents.map((c) => c.countries).flat()
  const displayedLocations = filterLocations(props.availableLocations)(term)

  const handleParentSelectBoxClick =
    (
      selectedParents: string[],
      setSelectedParents: (parents: string[]) => void
    ) =>
    (item: string) => {
      const newSelectedParents = selectedParents.includes(item)
        ? selectedParents.filter((p) => p !== item)
        : [...selectedParents, item]
      setSelectedParents(newSelectedParents)
    }

  const handleChildSelectBoxClick =
    (
      selectedChildren: string[],
      setSelectedChildren: (children: string[]) => void
    ) =>
    (child: string) => {
      const newSelectedChildren = selectedChildren.includes(child)
        ? selectedChildren.filter((p) => p !== child)
        : [...selectedChildren, child]
      setSelectedChildren(newSelectedChildren)
    }

  const hasSelectedCountriesOrCities = (continentCode: string): boolean =>
    props.selectedCountries.some((iso2) =>
      availableContinents.find(
        ({ code, countries }) =>
          code == continentCode &&
          countries.some((country) => country.iso2 === iso2)
      )
    ) ||
    props.selectedCities.some((geo_id) =>
      availableContinents.find(
        ({ code, countries }) =>
          code == continentCode &&
          countries.some(({ cities }) =>
            cities.some((city) => city.geo_id.toString() === geo_id)
          )
      )
    )

  const hasSelectedCities = (iso2: string): boolean =>
    !!availableCountries.find(
      (c) =>
        c.iso2 === iso2 &&
        c.cities.some(({ geo_id }) =>
          props.selectedCities.includes(geo_id.toString())
        )
    )

  const returnFocus = useRef(false)

  // the closed panel is inert, so focus would drop to the page
  const closeAndFocus = () => {
    returnFocus.current = true
    props.toggleOpen()
  }

  // after the close renders: the button is hidden while the mobile sheet is open
  useEffect(() => {
    if (!props.isOpen && returnFocus.current) {
      returnFocus.current = false
      headerRef.current?.focus()
    }
  }, [props.isOpen])

  const handleSave = closeAndFocus

  const handleCancel = () => {
    props.setSelectedContinents(initialContinents)
    props.setSelectedCountries(initialCountries)
    props.setSelectedCities(initialCities)
    closeAndFocus()
  }

  useEffect(() => {
    if (!props.isOpen) {
      return
    }
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault()
        handleSave()
      } else if (e.key === "Escape") {
        e.preventDefault()
        handleCancel()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("keydown", onKey)
    }
  }, [props.isOpen, handleSave, handleCancel])

  return (
    <div
      className={classnames(
        styles.dropdownWrapper,
        isSheet && styles.sheet,
        isSheet && props.isOpen && styles.sheetOpen
      )}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    >
      <button
        ref={headerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={props.isOpen}
        className={classnames(
          styles.topDropdownWrapper,
          isFocused && styles.focused
        )}
        onClick={props.toggleOpen}
      >
        {props.title}
        <MaskedIcon
          className={classnames(
            styles.arrow,
            props.isOpen && styles.rotated180
          )}
          src={arrowDownIcon}
          alt="arrow down icon"
          width={18}
          height={10}
          color="var(--fp-accent-text, var(--fp-teal))"
        />
      </button>
      <div
        inert={!props.isOpen}
        onKeyDown={filterTreeKeyDown}
        className={classnames(
          styles.filterBlock,
          props.isOpen && styles.open,
          props.isOpen && isFocused && styles.focused
        )}
      >
        <div className={`${styles.mobileHeader} mobileShow`}>
          <IconButton
            label="close"
            className={styles.closeButton}
            onClick={closeAndFocus}
          >
            <Image src={closeIcon} alt="" width={24} height={24} />
          </IconButton>
          <div className={styles.filterTitle}>filter by {props.title}</div>
        </div>
        <div
          style={{
            borderBottom: "2px solid var(--fp-accent, #3BC0A3)",
          }}
        >
          <SearchInput
            // on a touch device the keyboard would cover the list you came to browse
            autoFocus={props.isOpen && !isCoarsePointer}
            placeholder={`search for a ${props.title}`}
            value={term}
            onChange={setTerm}
            type="embedded"
          />
        </div>
        <div className={styles.dropdownContainer} tabIndex={-1}>
          {displayedLocations.continents.map((continent) => (
            <RecursiveDropdownField
              key={continent.code}
              parent={[continent.code, continent.name]}
              isSelectedParent={props.selectedContinents.includes(
                continent.code
              )}
              isOpen={
                openContinents.includes(continent.code) || term.length > 0
              }
              hasSelectedChildren={hasSelectedCountriesOrCities(continent.code)}
              onParentSelect={handleParentSelectBoxClick(
                props.selectedContinents,
                props.setSelectedContinents
              )}
              onParentToggle={handleParentToggle(setOpenContinents)}
            >
              {continent.countries.map((country) => (
                <DropdownField
                  key={country.iso2}
                  parent={[country.iso2, country.name]}
                  children={country.cities.map((c) => [c.geo_id, c.name])}
                  isParentSelectable={true}
                  isSelectedParent={props.selectedCountries.includes(
                    country.iso2
                  )}
                  isOpen={
                    openCountries.includes(country.iso2) || term.length > 0
                  }
                  hasSelectedChildren={hasSelectedCities(country.iso2)}
                  selectedChildren={props.selectedCities}
                  onParentSelect={handleParentSelectBoxClick(
                    props.selectedCountries,
                    props.setSelectedCountries
                  )}
                  onChildSelect={handleChildSelectBoxClick(
                    props.selectedCities,
                    props.setSelectedCities
                  )}
                  onParentToggle={handleParentToggle(setOpenCountries)}
                />
              ))}
            </RecursiveDropdownField>
          ))}
        </div>
        <button
          type="button"
          className={styles.showResultsButton}
          onClick={closeAndFocus}
        >
          show {props.resultCount}{" "}
          {Number(props.resultCount) === 1 ? "result" : "results"}
        </button>
      </div>
    </div>
  )
}

export default LocationFilterTree
