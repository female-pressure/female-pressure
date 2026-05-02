import { useMemo, useState } from "react"
import type { PageSize } from "@/interfaces/models/search"

type SortDirection = "asc" | "desc"

const DEFAULT_PAGE_SIZE: PageSize = 10

export function useSortedPager<T, K extends string>(
  items: T[],
  defaultSortKey: K,
  defaultSortDirection: SortDirection,
  getSortValue: (item: T, key: K) => string | number
) {
  const [sortKey, setSortKey] = useState<K>(defaultSortKey)
  const [sortDirection, setSortDirection] =
    useState<SortDirection>(defaultSortDirection)
  const [pageSize, setPageSize] = useState<PageSize>(DEFAULT_PAGE_SIZE)
  const [currentPage, setCurrentPage] = useState(0)

  const sortedItems = useMemo(
    () =>
      [...items].sort((a, b) => {
        const aValue = getSortValue(a, sortKey)
        const bValue = getSortValue(b, sortKey)
        if (aValue < bValue) {
          return sortDirection === "asc" ? -1 : 1
        }
        if (aValue > bValue) {
          return sortDirection === "asc" ? 1 : -1
        }
        return 0
      }),
    [items, sortKey, sortDirection, getSortValue]
  )

  const pages = useMemo(
    () => (pageSize === "all" ? 0 : Math.ceil(sortedItems.length / pageSize)),
    [pageSize, sortedItems.length]
  )

  const pagedItems = useMemo(() => {
    if (pageSize === "all") {
      return sortedItems
    }
    const start = currentPage * pageSize
    return sortedItems.slice(start, start + pageSize)
  }, [currentPage, pageSize, sortedItems])

  const toggleSort = (nextKey: K) => {
    if (nextKey === sortKey) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"))
      return
    }
    setSortKey(nextKey)
    setSortDirection("asc")
  }

  const handlePageSizeChange = (nextPageSize: PageSize) => {
    setPageSize(nextPageSize)
    setCurrentPage(0)
  }

  return {
    sortKey,
    sortDirection,
    pageSize,
    pages,
    pagedItems,
    currentPage,
    setCurrentPage,
    toggleSort,
    handlePageSizeChange,
  }
}
