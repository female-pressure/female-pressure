import classnames from "classnames"
import React, { useId } from "react"
import styles from "./search.module.scss"
import Image from "next/image"
import selectedMark from "../../../public/symbols/clearSymbol.svg"

type Props = {
  parent: [string, string]
  children: React.ReactNode
  isSelectedParent: boolean
  isOpen: boolean
  onParentSelect: (parent: string) => void
  onParentToggle: (parent: string) => void
  hasSelectedChildren: boolean
}

const RecursiveDropdownField = (props: Props) => {
  const {
    children,
    hasSelectedChildren,
    isOpen,
    isSelectedParent,
    onParentSelect,
    onParentToggle,
  } = props
  const [id, label] = props.parent
  const labelId = useId()
  return (
    <div>
      <div className={styles.parentContainer}>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-labelledby={labelId}
          onClick={() => onParentToggle(id)}
          className={classnames(styles.arrow, isOpen && styles.rotated)}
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
        <button
          type="button"
          role="checkbox"
          aria-checked={
            isSelectedParent ? true : hasSelectedChildren ? "mixed" : false
          }
          aria-labelledby={labelId}
          onClick={() => onParentSelect(id)}
          className={styles.selectionBox}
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
            <span style={{ marginTop: "-3px", color: "black" }}>-</span>
          ) : null}
        </button>
        <div
          id={labelId}
          onClick={() => onParentToggle(id)}
          className={styles.genreItem}
        >
          {label}
        </div>
      </div>

      <div
        inert={!isOpen}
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
