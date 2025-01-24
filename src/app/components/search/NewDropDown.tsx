import React from "react"
import styles from "../../search/search.module.scss"

type NestedLocations = {
  [key: string]: NestedLocations | string[] // Recursive type for nested objects or arrays of strings
}

type DropdownFieldProps = {
  parent: string
  children: string[] | Record<string, string[] | Record<string, string[]>>
  isSelectedParent: boolean
  isOpen: boolean
  selectedChildren: string[]
  onParentSelect: (parent: string) => void
  onChildSelect: (child: string) => void
  onParentToggle: (parent: string) => void
}

const DropdownField = ({
  parent,
  children,
  isSelectedParent,
  isOpen,
  selectedChildren,
  onParentSelect,
  onChildSelect,
  onParentToggle,
}: {
  parent: string
  children: string[] | NestedLocations
  isSelectedParent: boolean
  isOpen: boolean
  selectedChildren: string[]
  onParentSelect: (parent: string) => void
  onChildSelect: (child: string) => void
  onParentToggle: (parent: string) => void
}) => {
  const isNested = typeof children === "object" && !Array.isArray(children)

  return (
    <div>
      {/* Parent */}
      <div>
        <input
          type="checkbox"
          checked={isSelectedParent}
          onChange={() => onParentSelect(parent)}
        />
        <span onClick={() => onParentToggle(parent)}>{parent}</span>
      </div>

      {/* Children */}
      {isOpen &&
        (isNested
          ? Object.entries(children as NestedLocations).map(
              ([child, grandChildren]) => (
                <DropdownField
                  key={child}
                  parent={child}
                  children={grandChildren}
                  isSelectedParent={selectedChildren.includes(child)}
                  isOpen={isOpen}
                  selectedChildren={selectedChildren}
                  onParentSelect={onParentSelect}
                  onChildSelect={onChildSelect}
                  onParentToggle={onParentToggle}
                />
              )
            )
          : (children as string[]).map((child) => (
              <div key={child}>
                <input
                  type="checkbox"
                  checked={selectedChildren.includes(child)}
                  onChange={() => onChildSelect(child)}
                />
                <span>{child}</span>
              </div>
            )))}
    </div>
  )
}

export default DropdownField
