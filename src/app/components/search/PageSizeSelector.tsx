import { useState, useEffect, useRef } from "react"
import type { PageSize } from "@/interfaces/models/search"
import styles from "./search.module.scss"
import Image from "next/image"
import openArrow from "../../../../public/symbols/arrow-down-black.svg"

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
      <div
        className={styles.selectorButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        {pageSize === 0 ? "all" : pageSize}
        <Image
                  src={openArrow}
                  alt="clear symbol"
                  style={{marginLeft:"10px"}}
                />
      </div>
      {isOpen && (
        <div className={styles.dropdownList}>
          {pageSizes.map((size) => (
            <span
              key={size}
              className={styles.dropdownItem}
              onClick={() => handleSelect(size)}
            >
              {size === 0 ? "all" : size}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default PageSizeSelector
