import React, { ChangeEvent } from "react"
import Image from "next/image"
import styles from "./SearchInput.module.scss"
import searchIcon from "../../../../public/symbols/searchIcon.svg"
import clearIcon from "../../../../public/symbols/xSymbol.svg"

type SearchInputProps = {
  placeholder?: string
  value: string
  onChange: (value: string) => void
  type: string
}

const SearchInput: React.FC<SearchInputProps> = ({
  placeholder = "Search...",
  value,
  type,
  onChange,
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
        value={value}
        placeholder={placeholder}
        className={styles.searchInput}
        onChange={handleInputChange}
        style={
          type === "music genre" || type === "work field"
            ? { fontSize: "14px" }
            : undefined
        }
      />
      <div className={styles.iconContainer}>
        {value !== "" ? (
          <Image
            src={clearIcon}
            onClick={handleClear}
            alt="Search Icon"
            width={20}
            height={20}
          />
        ) : (
          <Image src={searchIcon} alt="Search Icon" width={20} height={20} />
        )}
      </div>
    </div>
  )
}

export default SearchInput
