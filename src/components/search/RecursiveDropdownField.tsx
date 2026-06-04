import classnames from "classnames"
import React from "react"
import styles from "./search.module.scss"
import Image from "next/image"
import type { StaticImageData } from "next/image"
import selectedMark from "../../../public/symbols/clearSymbol.svg"

type Props = {
  parent: [string, string]
  children: React.ReactNode
  isSelectedParent: boolean
  isOpen: boolean
  onParentSelect: (parent: string) => void
  onParentToggle: (parent: string) => void
  hasSelectedChildren: boolean
  selectedMarkIcon?: StaticImageData
}

const RecursiveDropdownField = (props: Props) => {
  const {
    children,
    hasSelectedChildren,
    isOpen,
    isSelectedParent,
    onParentSelect,
    onParentToggle,
    selectedMarkIcon,
  } = props
  const [id, label] = props.parent
  return (
    <div>
      <div className={styles.parentContainer}>
        {/* Dropdown Arrow */}
        <div
          onClick={() => onParentToggle(id)}
          className={classnames(styles.arrow, isOpen && styles.rotated)}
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
        <div onClick={() => onParentSelect(id)} className={styles.selectionBox}>
          {isSelectedParent ? (
            <Image
              src={selectedMarkIcon ?? selectedMark}
              alt="Selected"
              width={12}
              height={12}
              className={styles.selectedMark}
            />
          ) : hasSelectedChildren ? (
            <span style={{ marginTop: "-3px" }}>-</span>
          ) : null}
        </div>
        <div onClick={() => onParentToggle(id)} className={styles.genreItem}>
          {label}
        </div>
      </div>

      <div
        className={classnames(
          styles.dropdown,
          styles.recursiveChildContainer,
          isOpen && styles.open
        )}
      >
        {children}
      </div>
    </div>
  )
}

export default RecursiveDropdownField
