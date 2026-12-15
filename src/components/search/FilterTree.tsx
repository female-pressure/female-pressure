import type { Genres, WorkFields } from "@/interfaces/models/search"

import { useMemo, useState, useEffect, useRef } from "react"
import classnames from "classnames"
import Image from "next/image"
import MaskedIcon from "@/components/shared/MaskedIcon"
import ErrorMark from "@/components/form/ErrorMark"
import IconButton from "@/components/shared/IconButton"
import SearchInput from "./SearchInput"
import { filterTreeKeyDown } from "./filterTreeKeys"
import DropdownField from "./DropdownField"
import arrowDownIcon from "../../../public/symbols/arrow-down.svg"
import closeIcon from "../../../public/symbols/xSymbol.svg"
import styles from "./search.module.scss"
import { useCoarsePointer } from "@/hooks/useCoarsePointer"

interface Props {
  title: "music genre" | "work field"
  header?: React.ReactNode
  isOpen: boolean
  toggleOpen: () => void
  isParentSelectable: boolean
  injectParentAsChildren?: boolean
  availableFilters: Genres | WorkFields
  selectedParents: string[]
  selectedChildren: string[]
  setSelectedParents: (selected: string[]) => void
  setSelectedChildren: (selected: string[]) => void
  resultCount?: number
  presentation?: "panel" | "sheet"
  mode?: "filter" | "picker"
  selectedCount?: number
  maxLimit?: number
  hasError?: boolean
  // the message under the chooser
  errorId?: string
}

const FilterTree = (props: Props) => {
  const isCoarsePointer = useCoarsePointer()
  const isSheet = props.presentation === "sheet"
  const isPicker = props.mode === "picker"
  const [term, setTerm] = useState<string>("")
  const [openParents, setOpenParents] = useState<string[]>([])
  const [initialParents, setInitialParents] = useState<string[]>([])
  const [initialChildren, setInitialChildren] = useState<string[]>([])
  const [isFocused, setIsFocused] = useState(false)
  const headerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!props.isOpen) {
      setTerm("")
      setOpenParents([])
    }
  }, [props.isOpen])

  // remembered on open, so escape can revert to it
  useEffect(() => {
    if (props.isOpen) {
      setInitialParents([...props.selectedParents])
      setInitialChildren([...props.selectedChildren])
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

  const handleCancel = () => {
    props.setSelectedParents(initialParents)
    props.setSelectedChildren(initialChildren)
    closeAndFocus()
  }

  const handleSave = closeAndFocus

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

  const handleParentToggle = (parent: string) => {
    setOpenParents((prev) =>
      prev.includes(parent)
        ? prev.filter((p) => p !== parent)
        : [...prev, parent]
    )
  }

  const handleParentSelectBoxClick = (item: string) => {
    if (!props.isParentSelectable) {
      return
    }
    const selectedParents = props.selectedParents.includes(item)
      ? props.selectedParents.filter((p) => p !== item)
      : [...props.selectedParents, item]
    props.setSelectedParents(selectedParents)
  }

  const handleChildSelectBoxClick = (subGenre: string) => {
    const selectedChildren = props.selectedChildren.includes(subGenre)
      ? props.selectedChildren.filter((p) => p !== subGenre)
      : [...props.selectedChildren, subGenre]
    props.setSelectedChildren(selectedChildren)
  }

  const filterDropdown = (
    data: Record<string, string[]>,
    term: string
  ): Record<string, string[]> => {
    if (!term) {
      return data
    }
    const filtered: Props["availableFilters"] = {}
    for (const [key, values] of Object.entries(data)) {
      if (
        key.toLowerCase().includes(term.toLowerCase()) ||
        values.some((value) => value.toLowerCase().includes(term.toLowerCase()))
      ) {
        filtered[key] = values.filter((value) =>
          value.toLowerCase().includes(term.toLowerCase())
        )
      }
    }
    return filtered
  }
  const displayedFilters = filterDropdown(props.availableFilters, term)
  const displayedParents = Object.keys(displayedFilters)

  const parentsWithSelectedChildren = useMemo(
    () =>
      displayedParents.reduce(
        (acc, parentGenre) => {
          acc[parentGenre] = displayedFilters[parentGenre].some((child) =>
            props.selectedChildren.includes(child)
          )
          return acc
        },
        {} as Record<string, boolean>
      ),
    [displayedParents, displayedFilters]
  )
  const isAtLimit =
    isPicker &&
    props.maxLimit !== undefined &&
    (props.selectedCount ?? 0) >= props.maxLimit

  // at the limit the search is replaced, and the groups holding a selection
  // open, so the boxes to untick are in view
  useEffect(() => {
    if (!props.isOpen || !isAtLimit) {
      return
    }
    setTerm("")
    const withSelection = Object.entries(props.availableFilters)
      .filter(
        ([parent, children]) =>
          props.selectedParents.includes(parent) ||
          children.some((c: string) => props.selectedChildren.includes(c))
      )
      .map(([parent]) => parent)
    setOpenParents((prev) => [...new Set([...prev, ...withSelection])])
  }, [props.isOpen, isAtLimit])

  const getChildren = (parentGenre: keyof Genres) =>
    props.injectParentAsChildren
      ? ([...displayedFilters[parentGenre], parentGenre].sort() as string[])
      : displayedFilters[parentGenre]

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
        aria-describedby={
          props.hasError && !props.isOpen ? props.errorId : undefined
        }
        className={classnames(
          styles.topDropdownWrapper,
          isFocused && styles.focused,
          props.hasError && !props.isOpen && styles.error
        )}
        onClick={props.toggleOpen}
      >
        {/* while marked, the "!" sits left of the header */}
        {props.hasError && !props.isOpen ? (
          <span className={styles.headerWithMark}>
            <ErrorMark />
            <span className="visuallyHidden">marked:</span>
            {props.header ?? props.title}
          </span>
        ) : (
          (props.header ?? props.title)
        )}
        <MaskedIcon
          className={classnames(
            styles.arrow,
            props.isOpen && styles.rotated180
          )}
          src={arrowDownIcon}
          alt="arrow down icon"
          width={18}
          height={10}
          color={
            props.hasError
              ? "var(--fp-error)"
              : "var(--fp-accent-text, var(--fp-teal))"
          }
        />
      </button>
      <div
        inert={!props.isOpen}
        onKeyDown={filterTreeKeyDown}
        className={classnames(
          styles.filterBlock,
          props.isOpen && styles.open,
          props.isOpen && isFocused && styles.focused,
          props.hasError && !props.isOpen && styles.error,
          styles.workFieldsHigh,
          styles.musicGenresLow
        )}
      >
        <div className={styles.mobileHeader}>
          <IconButton
            label="close"
            className={styles.closeButton}
            onClick={isPicker ? handleCancel : closeAndFocus}
          >
            <Image src={closeIcon} alt="" width={24} height={24} />
          </IconButton>
          <div className={styles.filterTitle}>
            {isPicker ? `edit ${props.title}s` : `filter by ${props.title}`}
          </div>
          {isPicker && (
            <div className={styles.mobileSubHeader}>
              <p style={{ marginBottom: "0px" }}>
                you have selected {props.selectedCount} of max. {props.maxLimit}{" "}
                {props.title}s.
                <br />
                {props.selectedCount === 0 &&
                  `you must select at least 1 ${props.title}.`}
              </p>
            </div>
          )}
        </div>

        <div
          style={
            isAtLimit
              ? undefined
              : { borderBottom: "2px solid var(--fp-accent, #3BC0A3)" }
          }
        >
          {isAtLimit ? (
            <p className={styles.limitNote}>
              remove a {props.title} to add another one
            </p>
          ) : (
            <SearchInput
              // on a touch device the keyboard would cover the list you came to browse
              autoFocus={props.isOpen && !isCoarsePointer}
              placeholder={`search for a ${props.title}`}
              value={term}
              onChange={setTerm}
              type="embedded"
            />
          )}
        </div>
        <div className={styles.dropdownContainer} tabIndex={-1}>
          {displayedParents.map((parentGenre) => (
            <DropdownField
              key={parentGenre}
              parent={parentGenre}
              children={getChildren(parentGenre)}
              isParentSelectable={props.isParentSelectable}
              isSelectedParent={props.selectedParents.includes(parentGenre)}
              isOpen={openParents.includes(parentGenre) || term.length > 0}
              hasSelectedChildren={
                parentsWithSelectedChildren[parentGenre] ||
                (props.isParentSelectable &&
                  props.selectedChildren.includes(parentGenre))
              }
              selectedChildren={props.selectedChildren}
              onParentSelect={handleParentSelectBoxClick}
              onChildSelect={handleChildSelectBoxClick}
              onParentToggle={handleParentToggle}
              disableUnselected={isAtLimit}
            />
          ))}
        </div>
        <button
          type="button"
          className={classnames(
            styles.showResultsButton,
            isPicker && props.selectedCount === 0 && styles.disabled
          )}
          disabled={isPicker && props.selectedCount === 0}
          onClick={isPicker ? handleSave : closeAndFocus}
        >
          {isPicker
            ? `save ${props.title}s`
            : `show ${props.resultCount ?? ""} ${Number(props.resultCount) === 1 ? "result" : "results"}`}
        </button>
      </div>
    </div>
  )
}

export default FilterTree
