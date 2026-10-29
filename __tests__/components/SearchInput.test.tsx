import { describe, expect, it, jest } from "@jest/globals"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import SearchInput from "@/components/search/SearchInput"

describe("SearchInput", () => {
  it("renders the given value and placeholder", () => {
    render(
      <SearchInput
        value="berlin"
        onChange={jest.fn()}
        type="full-width"
        placeholder="search members"
      />
    )
    expect(screen.getByPlaceholderText("search members")).toHaveValue("berlin")
  })

  it("shows the search icon (not the clear icon) when empty", () => {
    render(<SearchInput value="" onChange={jest.fn()} type="full-width" />)
    expect(screen.getByRole("img", { name: "search icon" })).toBeInTheDocument()
    expect(
      screen.queryByRole("img", { name: "clear search" })
    ).not.toBeInTheDocument()
  })

  it("swaps to the clear icon once there is a value", () => {
    render(
      <SearchInput value="techno" onChange={jest.fn()} type="full-width" />
    )
    expect(
      screen.getByRole("img", { name: "clear search" })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("img", { name: "search icon" })
    ).not.toBeInTheDocument()
  })

  it("calls onChange with the typed text", async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(<SearchInput value="" onChange={onChange} type="full-width" />)
    await user.type(screen.getByRole("textbox"), "abc")

    expect(onChange).toHaveBeenCalledTimes(3)
    expect(onChange).toHaveBeenNthCalledWith(1, "a")
    expect(onChange).toHaveBeenNthCalledWith(2, "b")
    expect(onChange).toHaveBeenNthCalledWith(3, "c")
  })

  it("clears the value when the clear icon is clicked", async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(<SearchInput value="techno" onChange={onChange} type="full-width" />)
    await user.click(screen.getByRole("img", { name: "clear search" }))

    expect(onChange).toHaveBeenCalledWith("")
  })

  it("focuses the input when autoFocus is true", () => {
    render(
      <SearchInput value="" onChange={jest.fn()} type="full-width" autoFocus />
    )
    expect(screen.getByRole("textbox")).toHaveFocus()
  })

  it("calls onFocus and onBlur handlers", async () => {
    const user = userEvent.setup()
    const onFocus = jest.fn()
    const onBlur = jest.fn()
    render(
      <SearchInput
        value=""
        onChange={jest.fn()}
        type="full-width"
        onFocus={onFocus}
        onBlur={onBlur}
      />
    )
    const input = screen.getByRole("textbox")
    await user.click(input)
    expect(onFocus).toHaveBeenCalledTimes(1)

    await user.tab()
    expect(onBlur).toHaveBeenCalledTimes(1)
  })
})
