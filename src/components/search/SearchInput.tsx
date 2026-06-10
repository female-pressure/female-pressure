import React, { ChangeEvent } from "react"
import MaskedIcon from "@/components/shared/MaskedIcon"
import styles from "./SearchInput.module.scss"
import searchIcon from "../../../public/symbols/searchIcon.svg"
import clearIcon from "../../../public/symbols/xSymbol.svg"

type Props = {
  placeholder?: string
  autoFocus?: boolean
  value: string
  onChange: (value: string) => void
  type: "embedded" | "full-width"
}

const SearchInput: React.FC<Props> = ({
  autoFocus = false,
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
          <MaskedIcon
            src={clearIcon}
            onClick={handleClear}
            alt="clear search"
            size={18}
            color="var(--fp-accent-text, #3bc0a3)"
          />
        ) : (
          <MaskedIcon
            src={searchIcon}
            alt="search icon"
            size={20}
            color="var(--fp-accent-text, #3bc0a3)"
          />
        )}
      </div>
    </div>
  )
}

export default SearchInput
