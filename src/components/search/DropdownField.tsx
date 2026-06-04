import React from "react"
import Image from "next/image"
import type { StaticImageData } from "next/image"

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
  selectedMarkIcon?: StaticImageData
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
    selectedMarkIcon,
  } = props
  const children = props.children.map((c) =>
    typeof c === "string" ? [c, c] : c
  )
  const parentId = typeof parent === "string" ? parent : parent[0]
  const parentLabel = typeof parent === "string" ? parent : parent[1]
  return (
    <div>
      <div className={styles.parentContainer}>
        {/* Dropdown Arrow */}
        <div
          onClick={() => onParentToggle(parentId)}
          className={`${styles.arrow} ${isOpen ? styles.rotated : ""}`}
        >
          {hasSelectedChildren ? (
            <Image
              src="/symbols/dropdown-arrow-hollow.svg"
              alt="Dropdown Arrow"
              width={7}
              height={12}
            />
          ) : (
            <Image
              src="/symbols/dropdown-arrow-filled.svg"
              alt="Dropdown Arrow"
              width={6}
              height={12}
            />
          )}
        </div>
        {/* Checkbox */}
        {isParentSelectable && (
          <div
            onClick={() => onParentSelect(parentId)}
            className={styles.selectionBox}
          >
            {isSelectedParent ? (
              <Image
                src={selectedMarkIcon ?? selectedMark}
                alt="Selected"
                width={12}
                height={12}
                className={styles.selectedMark}
              />
            ) : hasSelectedChildren ? (
              <span style={{ marginTop: "-4px", fontSize: "21px" }}>-</span>
            ) : null}
          </div>
        )}
        {/* Parent Name */}
        <div
          onClick={() => onParentToggle(parentId)}
          className={`${styles.genreItem}`}
        >
          {parentLabel}
        </div>
      </div>

      {/* Dropdown with all child genres */}
      <div className={`${styles.dropdown} ${isOpen ? styles.open : ""}`}>
        {children.map(([id, label]) => (
          <div
            key={id}
            className={`${styles.childContainer} ${isParentSelectable ? styles.genreChildContainer : undefined}`}
          >
            {/* Checkbox */}
            <div
              onClick={() => onChildSelect(id, parentId)}
              className={styles.selectionBox}
            >
              {selectedChildren.includes(id) && (
                <Image
                  src={selectedMarkIcon ?? selectedMark}
                  alt="Selected"
                  width={12}
                  height={12}
                  className={styles.selectedMark}
                />
              )}
            </div>

            {/* Child Genre Name */}
            <div
              onClick={() => onChildSelect(id, parentId)}
              className={styles.genreItem}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DropdownField
