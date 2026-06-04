import type { Continent } from "@/interfaces/models/search"

import { useEffect, useState } from "react"
import type { StaticImageData } from "next/image"
import classnames from "classnames"
import Image from "next/image"
import { filterLocations } from "@/lib/search"
import SearchInput from "./SearchInput"
import DropdownField from "./DropdownField"
import RecursiveDropdownField from "./RecursiveDropdownField"
import closeIcon from "../../../public/symbols/xSymbol.svg"
import arrowDownIcon from "../../../public/symbols/arrow-down.svg"
import styles from "./search.module.scss"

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
  resultCount: number
  arrowIcon?: StaticImageData
  searchIcon?: StaticImageData
  clearIcon?: StaticImageData
  selectedMarkIcon?: StaticImageData
}

const LocationFilterTree = (props: Props) => {
  const [term, setTerm] = useState<string>("")
  const [openContinents, setOpenContinents] = useState<string[]>([])
  const [openCountries, setOpenCountries] = useState<string[]>([])
  const [isFocused, setIsFocused] = useState(false)

  useEffect(() => {
    if (!props.isOpen) {
      setTerm("")
    }
  }, [props.isOpen])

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

  return (
    <div
      className={styles.dropdownWrapper}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    >
      <button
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
        <Image
          className={`${styles.arrow} ${props.isOpen ? styles.rotated180 : ""}`}
          src={props.arrowIcon ?? arrowDownIcon}
          alt="Arrow down icon"
          style={{ width: "18px", height: "10px" }}
          width={18}
          height={10}
        />
      </button>
      <div
        className={classnames(
          styles.filterBlock,
          props.isOpen && styles.open,
          isFocused && styles.focused
        )}
      >
        <div className={`${styles.mobileHeader} mobileShow`}>
          <Image
            className={styles.closeButton}
            src={closeIcon}
            alt="Close"
            width={24}
            height={24}
            onClick={props.toggleOpen}
          />
          <div className={styles.filterTitle}>filter by {props.title}</div>
        </div>
        <div
          style={{
            borderBottom: "2px solid var(--search-filter-accent, #3BC0A3)",
          }}
        >
          <SearchInput
            placeholder={`search for a ${props.title}`}
            value={term}
            onChange={setTerm}
            type="embedded"
            searchIconSrc={props.searchIcon}
            clearIconSrc={props.clearIcon}
          />
        </div>
        <div className={styles.dropdownContainer}>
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
              selectedMarkIcon={props.selectedMarkIcon}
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
                  selectedMarkIcon={props.selectedMarkIcon}
                />
              ))}
            </RecursiveDropdownField>
          ))}
        </div>
        <div
          className={`${styles.showResultsButton}`}
          onClick={props.toggleOpen}
        >
          show {props.resultCount}{" "}
          {Number(props.resultCount) === 1 ? "result" : "results"}
        </div>
      </div>
    </div>
  )
}

export default LocationFilterTree
