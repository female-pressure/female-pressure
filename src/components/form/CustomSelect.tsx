import { useEffect, useId, useMemo, useRef, useState } from "react"
import { useClickOutside } from "@/hooks/useClickOutside"
import classnames from "classnames"
import MaskedIcon from "@/components/shared/MaskedIcon"
import ErrorMark from "@/components/form/ErrorMark"
import dropdownArrow from "../../../public/symbols/arrow-down.svg"
import styles from "./CustomSelect.module.scss"

interface Props {
  options: { value: string; label: string }[]
  selected: string | null
  onChange: (value: string | null) => void
  placeholder?: string
  error?: boolean
  // the message under the field
  errorId?: string
  onOpen?: () => void
  className?: string
  searchable?: boolean
  searchPlaceholder?: string
  // pass a taller value to fit a known-small list without scrolling
  optionListMaxHeight?: number
  // the trigger is not a native control, so a disabled fieldset does not reach it
  disabled?: boolean
  labelId?: string
  // name for a select without a visible label
  ariaLabel?: string
}

const CustomSelect = ({
  options,
  placeholder,
  selected,
  onChange,
  error = false,
  errorId,
  onOpen,
  className,
  searchable = false,
  searchPlaceholder = "type to search",
  optionListMaxHeight,
  disabled = false,
  labelId,
  ariaLabel,
}: Props) => {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [isFiltering, setIsFiltering] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const activeItemRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  const optionId = (index: number) => `${listId}-${index}`

  const close = () => {
    setIsOpen(false)
    setIsFiltering(false)
    setQuery("")
    setActiveIndex(-1)
  }

  useClickOutside([dropdownRef], [close], [isOpen])

  const selectedOption = options.find((option) => option.value === selected)

  const filteredOptions = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!searchable || !isFiltering || !term) {
      return options
    }
    return options.filter((option) => option.label.toLowerCase().includes(term))
  }, [options, query, searchable, isFiltering])

  useEffect(() => {
    activeItemRef.current?.scrollIntoView({ block: "nearest" })
  }, [activeIndex])

  const handleOptionClick = (value: string | null) => {
    onChange(value)
    close()
  }

  const openList = () => {
    if (disabled) {
      return
    }
    setIsOpen(true)
    setActiveIndex(options.findIndex((option) => option.value === selected))
    onOpen?.()
  }

  const toggleList = () => {
    if (isOpen) {
      close()
    } else {
      openList()
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      if (!isOpen) {
        openList()
        return
      }
      setActiveIndex((current) =>
        Math.min(current + 1, filteredOptions.length - 1)
      )
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      if (!isOpen) {
        openList()
        return
      }
      setActiveIndex((current) => Math.max(current - 1, 0))
    } else if (event.key === "Enter") {
      event.preventDefault()
      if (!isOpen) {
        openList()
        return
      }
      const option = filteredOptions[activeIndex]
      if (option) {
        handleOptionClick(option.value)
      }
    } else if (event.key === "Escape") {
      if (isOpen) {
        event.preventDefault()
        close()
      }
    } else if (event.key === " " && !searchable) {
      // space toggles a non-searchable select (like a native select); in
      // searchable mode space is a normal search character
      event.preventDefault()
      toggleList()
    }
  }

  const showList = isOpen && !disabled
  const hasActive =
    showList && activeIndex >= 0 && !!filteredOptions[activeIndex]
  const comboboxAria = {
    role: "combobox",
    "aria-expanded": showList,
    "aria-controls": showList ? listId : undefined,
    "aria-labelledby": labelId,
    "aria-label": labelId ? undefined : ariaLabel,
    "aria-activedescendant": hasActive ? optionId(activeIndex) : undefined,
  }

  const renderArrow = (onClick?: (event: React.MouseEvent) => void) => (
    <MaskedIcon
      src={dropdownArrow}
      alt="dropdown arrow"
      width={18}
      height={10}
      color={
        error ? "var(--fp-error)" : "var(--fp-accent-text, var(--fp-teal))"
      }
      className={classnames(styles.dropdownArrow, {
        [styles.rotated180]: isOpen,
      })}
      onClick={onClick}
    />
  )

  const optionList = (
    <div
      id={listId}
      role="listbox"
      className={styles.optionList}
      style={
        optionListMaxHeight ? { maxHeight: optionListMaxHeight } : undefined
      }
    >
      {placeholder && !isFiltering && (
        <div
          key="__placeholder__"
          id={`${listId}-none`}
          role="option"
          aria-selected={selected === null}
          className={styles.dropdownItem}
          onClick={() => handleOptionClick(null)}
        >
          {placeholder}
        </div>
      )}
      {filteredOptions.length === 0 ? (
        <div className={styles.noResults}>no matches</div>
      ) : (
        filteredOptions.map(({ value, label }, index) => (
          <div
            key={value}
            ref={index === activeIndex ? activeItemRef : undefined}
            id={optionId(index)}
            role="option"
            aria-selected={value === selected}
            className={classnames(styles.dropdownItem, {
              [styles.active]: index === activeIndex,
            })}
            onMouseEnter={() => setActiveIndex(index)}
            onClick={() => handleOptionClick(value)}
          >
            {label}
          </div>
        ))
      )}
    </div>
  )

  if (searchable) {
    // empty while open, so the search placeholder shows it can be searched
    const inputValue = showList ? query : (selectedOption?.label ?? "")
    return (
      <div className={styles.customSelectContainer} ref={dropdownRef}>
        <div
          className={classnames(styles.selectTrigger, className, {
            [styles.errorTrigger]: error,
            [styles.disabled]: disabled,
          })}
          aria-disabled={disabled || undefined}
          onClick={() => {
            openList()
            inputRef.current?.focus()
          }}
        >
          {error && <ErrorMark className={styles.errorMark} />}
          <input
            ref={inputRef}
            type="text"
            className={styles.searchTriggerInput}
            value={inputValue}
            placeholder={
              isOpen ? searchPlaceholder : (placeholder ?? searchPlaceholder)
            }
            autoComplete="off"
            disabled={disabled}
            {...comboboxAria}
            aria-autocomplete="list"
            aria-invalid={error || undefined}
            aria-describedby={error ? errorId : undefined}
            onFocus={openList}
            onChange={(event) => {
              setQuery(event.target.value)
              setIsFiltering(true)
              setIsOpen(true)
              setActiveIndex(0)
            }}
            onKeyDown={handleKeyDown}
          />
          {renderArrow((event) => {
            // the trigger only opens; the arrow also closes
            event.stopPropagation()
            if (isOpen) {
              close()
            } else {
              openList()
              inputRef.current?.focus()
            }
          })}
        </div>
        {showList && <div className={styles.dropdown}>{optionList}</div>}
      </div>
    )
  }

  const displayValue = selectedOption ? selectedOption.label : placeholder
  return (
    <div className={styles.customSelectContainer} ref={dropdownRef}>
      <div
        className={classnames(styles.selectTrigger, className, {
          [styles.errorTrigger]: error,
          [styles.disabled]: disabled,
        })}
        tabIndex={disabled ? -1 : 0}
        {...comboboxAria}
        aria-disabled={disabled || undefined}
        aria-invalid={error || undefined}
        aria-describedby={error ? errorId : undefined}
        onClick={toggleList}
        onKeyDown={handleKeyDown}
      >
        {error && <ErrorMark className={styles.errorMark} />}
        <span
          className={classnames(styles.selectValue, {
            [styles.hasValue]: !!selectedOption,
            [styles.errorValue]: error,
          })}
        >
          {displayValue}
        </span>
        {renderArrow()}
      </div>
      {showList && <div className={styles.dropdown}>{optionList}</div>}
    </div>
  )
}

export default CustomSelect
