import type { Genres, WorkFields } from "@/interfaces/models/search"

import { useMemo, useState, useEffect } from "react"
import classnames from "classnames"
import Image from "next/image"
import MaskedIcon from "@/components/shared/MaskedIcon"
import SearchInput from "./SearchInput"
import DropdownField from "./DropdownField"
import arrowDownIcon from "../../../public/symbols/arrow-down.svg"
import closeIcon from "../../../public/symbols/xSymbol.svg"
import styles from "./search.module.scss"
import { useCoarsePointer } from "@/hooks/useCoarsePointer"

interface Props {
  title: "music genre" | "work field"
  header?: React.ReactNode // optional custom header
  isOpen: boolean
  toggleOpen: () => void
  isParentSelectable: boolean
  injectParentAsChildren?: boolean
  availableFilters: Genres | WorkFields
  selectedParents: string[]
  selectedChildren: string[]
  setSelectedParents: (selected: string[]) => void
  setSelectedChildren: (selected: string[]) => void
  resultCount: number
  isMobileModal?: boolean
  selectedCount?: number
  maxLimit?: number
  hasError?: boolean
}

const FilterTree = (props: Props) => {
  const isCoarsePointer = useCoarsePointer()
  const [term, setTerm] = useState<string>("")
  const [openParents, setOpenParents] = useState<string[]>([])
  const [initialParents, setInitialParents] = useState<string[]>([])
  const [initialChildren, setInitialChildren] = useState<string[]>([])
  const [isFocused, setIsFocused] = useState(false)

  useEffect(() => {
    if (!props.isOpen) {
      setTerm("")
    }
  }, [props.isOpen])

  // Remember the selection when the tree opens, so Escape can revert to it
  // (Enter keeps it). Applies to every tree, inline or modal.
  useEffect(() => {
    if (props.isOpen) {
      setInitialParents([...props.selectedParents])
      setInitialChildren([...props.selectedChildren])
    }
  }, [props.isOpen])

  // Toggle body class for scroll prevention
  useEffect(() => {
    if (!props.isMobileModal) {
      return
    }

    if (props.isOpen) {
      document.body.classList.add("mobile-modal-open")
    } else {
      document.body.classList.remove("mobile-modal-open")
    }

    return () => {
      document.body.classList.remove("mobile-modal-open")
    }
  }, [props.isMobileModal, props.isOpen])

  const handleCancel = () => {
    // Revert to initial selection
    props.setSelectedParents(initialParents)
    props.setSelectedChildren(initialChildren)
    props.toggleOpen()
  }

  const handleSave = () => {
    // Keep current selection and close
    props.toggleOpen()
  }

  // Close the open dropdown from the keyboard: Enter keeps the selection, Escape
  // reverts to what it was when the tree opened. A document-level listener is
  // used rather than an onKeyDown on the wrapper because once you tick an item
  // the focus leaves the search field, and the clicked rows are not focusable —
  // so key events would no longer reach the wrapper. handleSave/handleCancel are
  // in the deps so the listener always sees the current selection, never a stale
  // one.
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
  const getChildren = (parentGenre: keyof Genres) =>
    props.injectParentAsChildren
      ? ([...displayedFilters[parentGenre], parentGenre].sort() as string[])
      : displayedFilters[parentGenre]

  return (
    <div
      className={classnames(
        styles.dropdownWrapper,
        props.isMobileModal && styles.mobileModal,
        props.isMobileModal && props.isOpen && styles.mobileModalOpen
      )}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    >
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={props.isOpen}
        className={classnames(
          styles.topDropdownWrapper,
          isFocused && styles.focused,
          props.hasError && !props.isOpen && styles.error
        )}
        onClick={props.toggleOpen}
      >
        {props.header ?? props.title}
        <MaskedIcon
          className={classnames(
            styles.arrow,
            props.isOpen && styles.rotated180,
            props.hasError && "errorIcon"
          )}
          src={arrowDownIcon}
          alt="arrow down icon"
          width={18}
          height={10}
          color="var(--fp-accent-text, #3bc0a3)"
        />
      </button>
      <div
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
          <Image
            className={styles.closeButton}
            src={closeIcon}
            alt="Close"
            width={24}
            height={24}
            onClick={props.isMobileModal ? handleCancel : props.toggleOpen}
          />
          <div className={styles.filterTitle}>
            {props.isMobileModal
              ? `edit ${props.title}s`
              : `filter by ${props.title}`}
          </div>
          {props.isMobileModal && (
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
        <div className={styles.dropdownContainer}>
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
            />
          ))}
        </div>
        <div
          className={classnames(
            styles.showResultsButton,
            props.isMobileModal && props.selectedCount === 0 && styles.disabled
          )}
          onClick={
            props.isMobileModal && props.selectedCount === 0
              ? undefined
              : props.isMobileModal
                ? handleSave
                : props.toggleOpen
          }
        >
          {props.isMobileModal
            ? `save ${props.title}s`
            : `show ${props.resultCount} ${Number(props.resultCount) === 1 ? "result" : "results"}`}
        </div>
      </div>
    </div>
  )
}

export default FilterTree
