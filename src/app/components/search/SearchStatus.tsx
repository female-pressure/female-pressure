import type { Locations, PageSize, SortOrder } from "@/interfaces/models/search"

import classnames from "classnames"
import {
  getCityName,
  getCountryName,
  getContinentName,
} from "../../../lib/search"
import PageSizeSelector from "./PageSizeSelector"

import clearSymbol from "../../../../public/symbols/clearSymbol.svg"
import sortHeart from "../../../../public/symbols/heart.svg"
import styles from "./search.module.scss"
import Image from "next/image"

interface Props {
  total: number
  term: string
  setTerm: (term: string) => void
  availableLocations: Locations
  clearAllFilters: () => void
  pageSize: PageSize
  selectedContinents: string[]
  selectedCountries: string[]
  selectedCities: string[]
  selectedGenreCategories: string[]
  selectedGenres: string[]
  selectedWorkFields: string[]
  removeFilter: (tag: string) => void
  setPageSize: (pageSize: PageSize) => void
  filters: string[]
  isLoggedIn: boolean
  sortOrder: SortOrder | undefined
  toggleSortOrder: () => void
}

const SearchStatus = ({
  filters,
  total,
  term,
  selectedContinents,
  selectedCountries,
  selectedCities,
  selectedGenreCategories,
  selectedGenres,
  selectedWorkFields,
  setTerm,
  availableLocations,
  clearAllFilters,
  removeFilter,
  pageSize,
  setPageSize,
  isLoggedIn,
  sortOrder,
  toggleSortOrder,
}: Props) => (
  <div className={styles.searchStatus}>
    <div className={styles.topRow}>
      <div className={styles.totalResults}>
        {total} result{total == 1 ? "" : "s"} for
      </div>
      <button className={styles.clearButton} onClick={clearAllFilters}>
        clear all filters
      </button>
      <div className={styles.pageSizeContainer}>
        show: <PageSizeSelector pageSize={pageSize} setPageSize={setPageSize} />
      </div>
      <div className={styles.pillContainer}>
        {term && (
          <div className={`${styles.tag} ${styles.textTag}`}>
            <span>{term} </span>
            <Image
              src={clearSymbol}
              alt="clear symbol"
              className={styles.removeTagButton}
              onClick={() => setTerm("")}
            />
          </div>
        )}
        {filters.map((tag) => {
          const isGenreCategory = selectedGenreCategories.includes(tag)
          const isGenre = isGenreCategory || selectedGenres.includes(tag)
          const isWorkField = selectedWorkFields.includes(tag)
          const isCity = selectedCities.includes(tag)
          const isCountry = selectedCountries.includes(tag)
          const isContinent = selectedContinents.includes(tag)
          const isLocation = isCity || isCountry || isContinent
          const label = isCity
            ? getCityName(availableLocations, tag) || tag
            : isCountry
              ? getCountryName(availableLocations, tag) || tag
              : isContinent
                ? getContinentName(availableLocations, tag) || tag
                : isGenreCategory
                  ? `[${tag}]`
                  : tag
          return (
            <div
              key={tag}
              className={classnames(
                styles.tag,
                isGenre && styles.genreTag,
                isWorkField && styles.workFieldTag,
                isLocation && styles.locationTag
              )}
            >
              <span>{label}</span>
              <Image
                src={clearSymbol}
                alt="clear symbol"
                className={styles.removeTagButton}
                width={15}
                height={15}
                onClick={() => removeFilter(tag)}
              />
            </div>
          )
        })}
      </div>
    </div>
    <div className={styles.bottomRow}>
      {isLoggedIn && (
        <div
          className={classnames(
            styles.sortButton,
            sortOrder === "followed" && styles.sortFollowed
          )}
          onClick={toggleSortOrder}
        >
          <Image
            className={styles.heart}
            src={sortHeart}
            alt="sorting heart"
            width={28}
            height={24}
          />
        </div>
      )}
      <button className={styles.clearButton} onClick={clearAllFilters}>
        clear all filters
      </button>
    </div>
  </div>
)

export default SearchStatus
