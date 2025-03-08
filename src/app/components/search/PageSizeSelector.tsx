import { useState, useEffect, useRef } from "react"
import type { PageSize } from "@/interfaces/models/search"
import styles from "./search.module.scss"

interface Props {
  pageSize: PageSize
  setPageSize: (size: PageSize) => void
}

const pageSizes: PageSize[] = [10, 25, 50, 0]

const PageSizeSelector = ({ pageSize, setPageSize }: Props) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const handleSelect = (size: PageSize) => {
    setPageSize(size)
    setIsOpen(false)
  }

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false)
    }
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <div className={styles.pageSizeSelector} ref={dropdownRef}>
      <button
        className={styles.selectorButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        {pageSize === 0 ? "All" : pageSize}
      </button>
      {isOpen && (
        <ul className={styles.dropdownList}>
          {pageSizes.map((size) => (
            <li
              key={size}
              className={styles.dropdownItem}
              onClick={() => handleSelect(size)}
            >
              {size === 0 ? "All" : size}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default PageSizeSelector
