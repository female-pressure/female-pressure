import { beforeAll, describe, expect, it, jest } from "@jest/globals"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { useState } from "react"
import PresetOrCustomField from "@/components/form/PresetOrCustomField"

// jsdom does not implement Element.scrollIntoView; the underlying CustomSelect
// calls it when the keyboard-active option changes.
beforeAll(() => {
  Element.prototype.scrollIntoView = jest.fn()
})

const options = [
  { value: "rock", label: "Rock" },
  { value: "techno", label: "Techno" },
]

// PresetOrCustomField is a controlled component whose own internal
// `manualCustom` state interacts with the `value` prop via an effect, so a
// couple of scenarios (typing into the custom input, returning to the list)
// need a real controlled parent rather than a static `onChange` mock.
function Harness({ initialValue = null }: { initialValue?: string | null }) {
  const [value, setValue] = useState<string | null>(initialValue)
  return (
    <PresetOrCustomField
      value={value}
      onChange={setValue}
      options={options}
      placeholder="choose a genre"
    />
  )
}

describe("PresetOrCustomField", () => {
  it("shows the preset dropdown with a placeholder when no value is set", () => {
    render(
      <PresetOrCustomField
        value={null}
        onChange={jest.fn()}
        options={options}
        placeholder="choose a genre"
      />
    )
    expect(screen.getByText("choose a genre")).toBeInTheDocument()
    expect(
      screen.queryByPlaceholderText("type a custom value")
    ).not.toBeInTheDocument()
  })

  it("shows the selected preset's label", () => {
    render(
      <PresetOrCustomField
        value="techno"
        onChange={jest.fn()}
        options={options}
      />
    )
    expect(screen.getByText("Techno")).toBeInTheDocument()
  })

  it("calls onChange with the picked preset's value", async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(
      <PresetOrCustomField
        value={null}
        onChange={onChange}
        options={options}
        placeholder="choose a genre"
      />
    )
    await user.click(screen.getByText("choose a genre"))
    await user.click(screen.getByText("Rock"))

    expect(onChange).toHaveBeenCalledWith("rock")
  })

  it("renders the custom input directly when the value isn't among the presets", () => {
    render(
      <PresetOrCustomField
        value="Custom Genre"
        onChange={jest.fn()}
        options={options}
        placeholder="choose a genre"
      />
    )
    expect(screen.getByPlaceholderText("type a custom value")).toHaveValue(
      "Custom Genre"
    )
    expect(
      screen.getByRole("button", { name: "choose from list" })
    ).toBeInTheDocument()
    expect(screen.queryByText("choose a genre")).not.toBeInTheDocument()
  })

  it("switches to the custom text input and clears the value when '+ custom…' is chosen", async () => {
    const user = userEvent.setup()
    render(<Harness />)

    await user.click(screen.getByText("choose a genre"))
    await user.click(screen.getByText("+ custom…"))

    const input = screen.getByPlaceholderText("type a custom value")
    expect(input).toHaveValue("")
  })

  it("lets the user type a custom value", async () => {
    const user = userEvent.setup()
    render(<Harness />)

    await user.click(screen.getByText("choose a genre"))
    await user.click(screen.getByText("+ custom…"))
    const input = screen.getByPlaceholderText("type a custom value")
    await user.type(input, "acid house")

    expect(input).toHaveValue("acid house")
  })

  it("returns to the preset list and clears the value when 'choose from list' is clicked", async () => {
    const user = userEvent.setup()
    render(<Harness initialValue="Custom Genre" />)
    expect(
      screen.getByPlaceholderText("type a custom value")
    ).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "choose from list" }))

    expect(
      screen.queryByPlaceholderText("type a custom value")
    ).not.toBeInTheDocument()
    expect(screen.getByText("choose a genre")).toBeInTheDocument()
  })

  it("exits manual-custom mode when the value is set to a preset from outside", async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    const { rerender } = render(
      <PresetOrCustomField
        value={null}
        onChange={onChange}
        options={options}
        placeholder="choose a genre"
      />
    )
    await user.click(screen.getByText("choose a genre"))
    await user.click(screen.getByText("+ custom…"))
    expect(
      screen.getByPlaceholderText("type a custom value")
    ).toBeInTheDocument()

    // simulate the parent (e.g. switching which record is being edited)
    // setting the value to a preset directly, bypassing this field's own UI
    rerender(
      <PresetOrCustomField
        value="rock"
        onChange={onChange}
        options={options}
        placeholder="choose a genre"
      />
    )

    expect(
      screen.queryByPlaceholderText("type a custom value")
    ).not.toBeInTheDocument()
    expect(screen.getByText("Rock")).toBeInTheDocument()
  })
})
