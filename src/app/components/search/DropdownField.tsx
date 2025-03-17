import React from "react"
import styles from "./search.module.scss"
import Image from "next/image"
import selectedMark from "../../../../public/symbols/clearSymbol.svg"

type DropdownFieldProps = {
  type: string
  parent: string
  children: string[]
  isParentSelectable: boolean
  isSelectedParent: boolean
  isOpen: boolean
  selectedChildren: string[]
  onParentSelect: (parent: string) => void
  onChildSelect: (child: string, parent: string) => void
  onParentToggle: (parent: string) => void
  hasSelectedChildren: boolean
}

const DropdownField: React.FC<DropdownFieldProps> = ({
  type,
  parent,
  children,
  isParentSelectable,
  isSelectedParent,
  isOpen,
  selectedChildren,
  onParentSelect,
  onChildSelect,
  onParentToggle,
  hasSelectedChildren,
}: DropdownFieldProps) => {
  const sortChildrenAlphabetically = (children: string[]): string[] => {
    return children.slice().sort((a, b) => a.localeCompare(b))
  }

  const sortedChildren = sortChildrenAlphabetically(children)

  return (
    <div>
      <div className={styles.parentContainer}>
        {/* Dropdown Arrow */}
        <div
          onClick={() => onParentToggle(parent)}
          className={`${styles.arrow} ${isOpen ? styles.rotated : ""}`}
        >
          <Image
            src="/symbols/dropdown-arrow-filled.svg"
            alt="Dropdown Arrow"
            width={6}
            height={12}
          />
        </div>
        {/* Checkbox ) */}
        {isParentSelectable && (
          <div
            onClick={() => onParentSelect(parent)}
            className={styles.selectionBox}
          >
            {isSelectedParent ? (
              <Image
                src={selectedMark}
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
          onClick={() => onParentToggle(parent)}
          className={`${styles.genreItem}`}
        >
          {parent}
        </div>
      </div>

      {/* Dropdown with all child genres */}
      <div className={`${styles.dropdown} ${isOpen ? styles.open : ""}`}>
        {sortedChildren.map((child) => (
          <div
            key={child}
            className={`${styles.childContainer} ${type == "music genre" ? styles.genreChildContainer : undefined}`}
          >
            {/* Checkbox */}
            <div
              onClick={() => onChildSelect(child, parent)}
              className={styles.selectionBox}
            >
              {selectedChildren.includes(child) && (
                <Image
                  src={selectedMark}
                  alt="Selected"
                  width={12}
                  height={12}
                  className={styles.selectedMark}
                />
              )}
            </div>

            {/* Child Genre Name */}
            <div
              onClick={() => onChildSelect(child, parent)}
              className={styles.genreItem}
            >
              {child}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DropdownField
