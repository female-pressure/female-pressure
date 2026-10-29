import { describe, expect, it } from "@jest/globals"
import { act, renderHook } from "@testing-library/react"
import { useSortedPager } from "@/hooks/useSortedPager"

type Item = { name: string; age: number }

const items: Item[] = [
  { name: "carol", age: 40 },
  { name: "alice", age: 30 },
  { name: "bob", age: 20 },
]

const getSortValue = (item: Item, key: keyof Item) => item[key]

describe("useSortedPager", () => {
  it("sorts by the default key and direction", () => {
    const { result } = renderHook(() =>
      useSortedPager(items, "name", "asc", getSortValue)
    )
    expect(result.current.pagedItems.map((i) => i.name)).toEqual([
      "alice",
      "bob",
      "carol",
    ])
    expect(result.current.sortKey).toBe("name")
    expect(result.current.sortDirection).toBe("asc")
  })

  it("toggles direction when sorting the same key twice", () => {
    const { result } = renderHook(() =>
      useSortedPager(items, "name", "asc", getSortValue)
    )
    act(() => result.current.toggleSort("name"))
    expect(result.current.sortDirection).toBe("desc")
    expect(result.current.pagedItems.map((i) => i.name)).toEqual([
      "carol",
      "bob",
      "alice",
    ])

    act(() => result.current.toggleSort("name"))
    expect(result.current.sortDirection).toBe("asc")
  })

  it("switches sort key and resets direction to asc", () => {
    const { result } = renderHook(() =>
      useSortedPager<Item, keyof Item>(items, "name", "desc", getSortValue)
    )
    act(() => result.current.toggleSort("age"))
    expect(result.current.sortKey).toBe("age")
    expect(result.current.sortDirection).toBe("asc")
    expect(result.current.pagedItems.map((i) => i.age)).toEqual([20, 30, 40])
  })

  it("paginates according to the page size and resets to page 0 on size change", () => {
    const bigList: Item[] = Array.from({ length: 55 }, (_, i) => ({
      name: `item-${i}`,
      age: i,
    }))
    const { result } = renderHook(() =>
      useSortedPager(bigList, "age", "asc", getSortValue)
    )
    expect(result.current.pages).toBe(6) // default page size is 10
    expect(result.current.pagedItems).toHaveLength(10)

    act(() => result.current.setCurrentPage(5))
    expect(result.current.pagedItems).toHaveLength(5)

    act(() => result.current.handlePageSizeChange(25))
    expect(result.current.pageSize).toBe(25)
    expect(result.current.currentPage).toBe(0)
    expect(result.current.pages).toBe(3)
  })

  it("shows all items and reports zero pages when pageSize is 'all'", () => {
    const { result } = renderHook(() =>
      useSortedPager(items, "name", "asc", getSortValue)
    )
    act(() => result.current.handlePageSizeChange("all"))
    expect(result.current.pages).toBe(0)
    expect(result.current.pagedItems).toHaveLength(items.length)
  })
})
