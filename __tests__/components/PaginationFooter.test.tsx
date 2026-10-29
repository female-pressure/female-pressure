import { afterEach, beforeAll, describe, expect, it, jest } from "@jest/globals"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { PaginationFooter } from "@/components/admin/PaginationFooter"

// jsdom does not implement window.scrollTo; Pager calls it on page-change
// clicks when scrollToTopOnChange is true.
beforeAll(() => {
  window.scrollTo = jest.fn()
})

afterEach(() => {
  jest.clearAllMocks()
})

describe("PaginationFooter", () => {
  it("renders nothing when there is only one page", () => {
    const { container } = render(
      <PaginationFooter
        pages={1}
        currentPage={0}
        setCurrentPage={jest.fn()}
        pageSize={10}
        onShowAll={jest.fn()}
      />
    )
    expect(container).toBeEmptyDOMElement()
  })

  it("renders nothing when there are no pages", () => {
    const { container } = render(
      <PaginationFooter
        pages={0}
        currentPage={0}
        setCurrentPage={jest.fn()}
        pageSize={10}
        onShowAll={jest.fn()}
      />
    )
    expect(container).toBeEmptyDOMElement()
  })

  it("renders page controls when there is more than one page", () => {
    render(
      <PaginationFooter
        pages={3}
        currentPage={0}
        setCurrentPage={jest.fn()}
        pageSize={10}
        onShowAll={jest.fn()}
      />
    )
    expect(screen.getByText("1")).toBeInTheDocument()
    expect(screen.getByText("2")).toBeInTheDocument()
    expect(screen.getByText("3")).toBeInTheDocument()
  })

  it("shows a 'show all' button when a fixed page size is active", () => {
    render(
      <PaginationFooter
        pages={3}
        currentPage={0}
        setCurrentPage={jest.fn()}
        pageSize={10}
        onShowAll={jest.fn()}
      />
    )
    expect(screen.getByText("show all")).toBeInTheDocument()
  })

  it("hides the 'show all' button once the page size is 'all'", () => {
    render(
      <PaginationFooter
        pages={3}
        currentPage={0}
        setCurrentPage={jest.fn()}
        pageSize="all"
        onShowAll={jest.fn()}
      />
    )
    expect(screen.queryByText("show all")).not.toBeInTheDocument()
  })

  it("calls onShowAll when the button is clicked", async () => {
    const user = userEvent.setup()
    const onShowAll = jest.fn()
    render(
      <PaginationFooter
        pages={3}
        currentPage={0}
        setCurrentPage={jest.fn()}
        pageSize={10}
        onShowAll={onShowAll}
      />
    )
    await user.click(screen.getByText("show all"))
    expect(onShowAll).toHaveBeenCalledTimes(1)
  })

  it("calls setCurrentPage when a page number is clicked", async () => {
    const user = userEvent.setup()
    const setCurrentPage = jest.fn()
    render(
      <PaginationFooter
        pages={3}
        currentPage={0}
        setCurrentPage={setCurrentPage}
        pageSize={10}
        onShowAll={jest.fn()}
      />
    )
    await user.click(screen.getByText("2"))
    expect(setCurrentPage).toHaveBeenCalledWith(1)
  })
})
