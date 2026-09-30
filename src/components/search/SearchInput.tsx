import React, { ChangeEvent, useEffect, useRef } from "react"
import MaskedIcon from "@/components/shared/MaskedIcon"
import styles from "./SearchInput.module.scss"
import searchIcon from "../../../public/symbols/searchIcon.svg"
import clearIcon from "../../../public/symbols/xSymbol.svg"
import classnames from "classnames"

type Props = {
  id?: string
  name?: string
  placeholder?: string
  autoFocus?: boolean
  value: string
  onChange: (value: string) => void
  onFocus?: () => void
  onBlur?: () => void
  type: "embedded" | "full-width"
  error?: boolean
  // the id of the message under the field, see fieldAria
  errorId?: string
  // false keeps the search icon instead of a clear button while typing
  clearable?: boolean
}

const SearchInput: React.FC<Props> = ({
  autoFocus = false,
  id,
  name = "search",
  placeholder = "Search...",
  value,
  type,
  onChange,
  onFocus,
  onBlur,
  error = false,
  errorId,
  clearable = true,
}) => {
  const inputRef = useRef<HTMLInputElement>(null)

  // Native `autoFocus` only fires on mount, but this input stays mounted while
  // the filter tree is merely hidden with CSS — so focus it whenever autoFocus
  // becomes true (i.e. each time the tree opens), not just on first render.
  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus()
    }
  }, [autoFocus])

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
  }

  const handleClear = () => {
    onChange("")
  }

  return (
    <div className={styles.searchInputContainer}>
      <input
        ref={inputRef}
        id={id}
        type="text"
        name={name}
        autoFocus={autoFocus}
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        className={classnames(styles.searchInput, {
          [styles.searchInputError]: error,
        })}
        aria-invalid={error || undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={handleInputChange}
        onFocus={onFocus}
        onBlur={onBlur}
        style={
          type === "embedded" ? { fontSize: "14px" } : { fontSize: "16px" }
        }
      />
      <div className={styles.iconContainer}>
        {clearable && value !== "" ? (
          <MaskedIcon
            src={clearIcon}
            onClick={handleClear}
            alt="clear search"
            size={18}
            color={
              error
                ? "var(--fp-error)"
                : "var(--fp-accent-text, var(--fp-teal))"
            }
          />
        ) : (
          <MaskedIcon
            src={searchIcon}
            alt="search icon"
            size={20}
            color={
              error
                ? "var(--fp-error)"
                : "var(--fp-accent-text, var(--fp-teal))"
            }
          />
        )}
      </div>
    </div>
  )
}

export default SearchInput
