import React, { ChangeEvent } from "react"
import Image from "next/image"
import type { StaticImageData } from "next/image"
import styles from "./SearchInput.module.scss"
import searchIcon from "../../../public/symbols/searchIcon.svg"
import clearIcon from "../../../public/symbols/xSymbol.svg"

type Props = {
  placeholder?: string
  autoFocus?: boolean
  value: string
  onChange: (value: string) => void
  type: "embedded" | "full-width"
  searchIconSrc?: StaticImageData
  clearIconSrc?: StaticImageData
}

const SearchInput: React.FC<Props> = ({
  autoFocus = false,
  placeholder = "Search...",
  value,
  type,
  onChange,
  searchIconSrc,
  clearIconSrc,
}) => {
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
  }

  const handleClear = () => {
    onChange("")
  }

  return (
    <div className={styles.searchInputContainer}>
      <input
        type="text"
        name="search"
        autoFocus={autoFocus}
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        className={styles.searchInput}
        onChange={handleInputChange}
        style={
          type === "embedded" ? { fontSize: "14px" } : { fontSize: "16px" }
        }
      />
      <div className={styles.iconContainer}>
        {value !== "" ? (
          <Image
            src={clearIconSrc ?? clearIcon}
            onClick={handleClear}
            alt="Search Icon"
            width={18}
            height={18}
          />
        ) : (
          <Image
            src={searchIconSrc ?? searchIcon}
            alt="Search Icon"
            width={20}
            height={20}
          />
        )}
      </div>
    </div>
  )
}

export default SearchInput
