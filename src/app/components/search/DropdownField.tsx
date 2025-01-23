import React from "react"
import styles from "../../search/search.module.scss"

type DropdownFieldProps = {
  parent: string
  children: string[]
  isSelectedParent: boolean
  isOpen: boolean
  selectedChildren: string[]
  onParentSelect: (parent: string) => void
  onChildSelect: (child: string) => void
  onParentToggle: (parent: string) => void
}

const DropdownField: React.FC<DropdownFieldProps> = ({
  parent,
  children,
  isSelectedParent,
  isOpen,
  selectedChildren,
  onParentSelect,
  onChildSelect,
  onParentToggle,
}: DropdownFieldProps) => {
  return (
    <div>
      {/* Parent Genre Div */}
      <div className={styles.parentContainer}>
        {/* Selection Box (Checkbox style) */}
        <div
          onClick={() => onParentSelect(parent)}
          className={`${styles.selectionBox} ${
            isSelectedParent ? styles.selected : ""
          }`}
        ></div>

        {/* Parent Genre Name */}
        <div
          onClick={() => onParentToggle(parent)}
          className={`${styles.genreItem}`}
        >
          {parent}
        </div>

        {/* Dropdown Arrow */}
        <div
          onClick={() => onParentToggle(parent)}
          className={`${styles.arrow} ${isOpen ? styles.rotated : ""}`}
        >
          &#9660; {/* Down arrow symbol */}
        </div>
      </div>

      {/* Dropdown with all child genres */}
      <div className={`${styles.dropdown} ${isOpen ? styles.open : ""}`}>
        {children.map((child) => (
          <div key={child} className={styles.childContainer}>
            {/* Selection Box (Checkbox style) */}
            <div
              onClick={() => onChildSelect(child)}
              className={`${styles.selectionBox} ${
                selectedChildren.includes(child) ? styles.selected : ""
              }`}
            ></div>

            {/* Child Genre Name */}
            <div
              onClick={() => onChildSelect(child)}
              className={`${styles.genreItem} ${
                selectedChildren.includes(child) ? styles.selected : ""
              }`}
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
