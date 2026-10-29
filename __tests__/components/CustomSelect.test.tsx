import { beforeAll, describe, expect, it, jest } from "@jest/globals"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import CustomSelect from "@/components/form/CustomSelect"

// jsdom does not implement Element.scrollIntoView; CustomSelect calls it when
// the keyboard-active option changes, so stub it for this environment.
beforeAll(() => {
  Element.prototype.scrollIntoView = jest.fn()
})

const options = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
  { value: "c", label: "Gamma" },
]

describe("CustomSelect (non-searchable)", () => {
  it("shows the placeholder when nothing is selected", () => {
    render(
      <CustomSelect
        options={options}
        selected={null}
        onChange={jest.fn()}
        placeholder="choose one"
      />
    )
    expect(screen.getByText("choose one")).toBeInTheDocument()
    expect(screen.queryByText("Alpha")).not.toBeInTheDocument()
  })

  it("shows the selected option's label", () => {
    render(
      <CustomSelect
        options={options}
        selected="b"
        onChange={jest.fn()}
        placeholder="choose one"
      />
    )
    expect(screen.getByText("Beta")).toBeInTheDocument()
  })

  it("opens the option list on click and lists every option", async () => {
    const user = userEvent.setup()
    render(
      <CustomSelect
        options={options}
        selected={null}
        onChange={jest.fn()}
        placeholder="choose one"
      />
    )
    await user.click(screen.getByText("choose one"))

    expect(screen.getByText("Alpha")).toBeInTheDocument()
    expect(screen.getByText("Beta")).toBeInTheDocument()
    expect(screen.getByText("Gamma")).toBeInTheDocument()
  })

  it("calls onChange with the clicked option's value and closes the list", async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(
      <CustomSelect
        options={options}
        selected={null}
        onChange={onChange}
        placeholder="choose one"
      />
    )
    await user.click(screen.getByText("choose one"))
    await user.click(screen.getByText("Gamma"))

    expect(onChange).toHaveBeenCalledWith("c")
    // list closes: only one "Gamma"-less occurrence, dropdown collapsed
    expect(screen.queryByText("Alpha")).not.toBeInTheDocument()
  })

  it("clears the selection when the placeholder entry is clicked", async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(
      <CustomSelect
        options={options}
        selected="a"
        onChange={onChange}
        placeholder="choose one"
      />
    )
    await user.click(screen.getByText("Alpha"))
    // the placeholder row appears inside the open list
    const placeholderEntries = screen.getAllByText("choose one")
    await user.click(placeholderEntries[placeholderEntries.length - 1])

    expect(onChange).toHaveBeenCalledWith(null)
  })

  it("closes the list on Escape", async () => {
    const user = userEvent.setup()
    render(
      <CustomSelect
        options={options}
        selected={null}
        onChange={jest.fn()}
        placeholder="choose one"
      />
    )
    const trigger = screen.getByText("choose one")
    await user.click(trigger)
    expect(screen.getByText("Alpha")).toBeInTheDocument()

    trigger.focus()
    await user.keyboard("{Escape}")
    expect(screen.queryByText("Alpha")).not.toBeInTheDocument()
  })

  it("selects the active option on Enter", async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(
      <CustomSelect
        options={options}
        selected={null}
        onChange={onChange}
        placeholder="choose one"
      />
    )
    const trigger = screen.getByText("choose one")
    await user.click(trigger) // opens, activeIndex = -1 (no current selection)
    await user.keyboard("{ArrowDown}") // moves to index 0 (Alpha)
    await user.keyboard("{Enter}")

    expect(onChange).toHaveBeenCalledWith("a")
  })
})

describe("CustomSelect (searchable)", () => {
  it("filters options as the user types", async () => {
    const user = userEvent.setup()
    render(
      <CustomSelect
        options={options}
        selected={null}
        onChange={jest.fn()}
        placeholder="choose one"
        searchable
      />
    )
    const input = screen.getByPlaceholderText("choose one")
    await user.click(input)
    await user.type(input, "Bet")

    expect(screen.getByText("Beta")).toBeInTheDocument()
    expect(screen.queryByText("Alpha")).not.toBeInTheDocument()
    expect(screen.queryByText("Gamma")).not.toBeInTheDocument()
  })

  it("shows a no-matches message when nothing matches the query", async () => {
    const user = userEvent.setup()
    render(
      <CustomSelect
        options={options}
        selected={null}
        onChange={jest.fn()}
        placeholder="choose one"
        searchable
      />
    )
    const input = screen.getByPlaceholderText("choose one")
    await user.click(input)
    await user.type(input, "zzz")

    expect(screen.getByText("no matches")).toBeInTheDocument()
  })

  it("selects a filtered option by clicking it", async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(
      <CustomSelect
        options={options}
        selected={null}
        onChange={onChange}
        placeholder="choose one"
        searchable
      />
    )
    const input = screen.getByPlaceholderText("choose one")
    await user.click(input)
    await user.type(input, "Gam")
    await user.click(screen.getByText("Gamma"))

    expect(onChange).toHaveBeenCalledWith("c")
  })
})
