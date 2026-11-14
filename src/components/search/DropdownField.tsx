import React, { useId } from "react"
import Image from "next/image"

import styles from "./search.module.scss"
import selectedMark from "../../../public/symbols/clearSymbol.svg"

type DropdownFieldProps = {
  parent: string | [string, string]
  children: Array<string | [string, string]>
  isParentSelectable: boolean
  isSelectedParent: boolean
  isOpen: boolean
  selectedChildren: string[]
  onParentSelect: (parent: string) => void
  onChildSelect: (child: string, parent: string) => void
  onParentToggle: (parent: string) => void
  hasSelectedChildren: boolean
  // at the selection limit: unticked boxes can't be ticked
  disableUnselected?: boolean
}

const DropdownField: React.FC<DropdownFieldProps> = (
  props: DropdownFieldProps
) => {
  const {
    parent,
    isParentSelectable,
    isSelectedParent,
    isOpen,
    selectedChildren,
    onParentSelect,
    onChildSelect,
    onParentToggle,
    hasSelectedChildren,
    disableUnselected,
  } = props
  const labelId = useId()
  const children = props.children.map((c) =>
    typeof c === "string" ? [c, c] : c
  )
  const parentId = typeof parent === "string" ? parent : parent[0]
  const parentLabel = typeof parent === "string" ? parent : parent[1]
  const isParentDisabled = disableUnselected && !isSelectedParent
  return (
    <div>
      <div className={styles.parentContainer}>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-labelledby={labelId}
          onClick={() => onParentToggle(parentId)}
          className={`${styles.arrow} ${isOpen ? styles.rotated : ""}`}
        >
          {hasSelectedChildren ? (
            <Image
              src="/symbols/dropdown-arrow-hollow.svg"
              alt=""
              width={7}
              height={12}
            />
          ) : (
            <Image
              src="/symbols/dropdown-arrow-filled.svg"
              alt=""
              width={6}
              height={12}
            />
          )}
        </button>
        {isParentSelectable && (
          <button
            type="button"
            role="checkbox"
            aria-checked={
              isSelectedParent ? true : hasSelectedChildren ? "mixed" : false
            }
            aria-labelledby={labelId}
            aria-disabled={isParentDisabled || undefined}
            onClick={() => !isParentDisabled && onParentSelect(parentId)}
            className={`${styles.selectionBox} ${isParentDisabled ? styles.disabledItem : ""}`}
          >
            {isSelectedParent ? (
              <Image
                src={selectedMark}
                alt=""
                width={12}
                height={12}
                className={styles.selectedMark}
              />
            ) : hasSelectedChildren ? (
              <span
                style={{ marginTop: "-4px", fontSize: "21px", color: "black" }}
              >
                -
              </span>
            ) : null}
          </button>
        )}
        <div
          id={labelId}
          onClick={() => onParentToggle(parentId)}
          className={`${styles.genreItem}`}
        >
          {parentLabel}
        </div>
      </div>

      <div
        inert={!isOpen}
        className={`${styles.dropdown} ${isOpen ? styles.open : ""}`}
      >
        {children.map(([id, label], index) => {
          const isDisabled = disableUnselected && !selectedChildren.includes(id)
          const select = () => !isDisabled && onChildSelect(id, parentId)
          return (
            <div
              key={id}
              className={`${styles.childContainer} ${isParentSelectable ? styles.genreChildContainer : undefined} ${isDisabled ? styles.disabledItem : ""}`}
            >
              <button
                type="button"
                role="checkbox"
                aria-checked={selectedChildren.includes(id)}
                aria-disabled={isDisabled || undefined}
                aria-labelledby={`${labelId}-${index}`}
                onClick={select}
                className={styles.selectionBox}
              >
                {selectedChildren.includes(id) && (
                  <Image
                    src={selectedMark}
                    alt=""
                    width={12}
                    height={12}
                    className={styles.selectedMark}
                  />
                )}
              </button>

              <div
                id={`${labelId}-${index}`}
                onClick={select}
                className={styles.genreItem}
              >
                {label}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default DropdownField
