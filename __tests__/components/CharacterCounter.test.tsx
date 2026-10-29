import { describe, expect, it } from "@jest/globals"
import { render, screen } from "@testing-library/react"
import CharacterCounter from "@/components/form/CharacterCounter"

describe("CharacterCounter", () => {
  it("shows a current/max count by default", () => {
    render(<CharacterCounter currentLength={5} maxLength={20} />)
    expect(screen.getByText("5/20")).toBeInTheDocument()
  })

  it("hides the counter when an error is present", () => {
    render(<CharacterCounter currentLength={5} maxLength={20} error="bad" />)
    expect(screen.queryByText("5/20")).not.toBeInTheDocument()
  })

  it("shows the counter again once the error is cleared", () => {
    const { rerender } = render(
      <CharacterCounter currentLength={5} maxLength={20} error="bad" />
    )
    expect(screen.queryByText("5/20")).not.toBeInTheDocument()

    rerender(<CharacterCounter currentLength={5} maxLength={20} />)
    expect(screen.getByText("5/20")).toBeInTheDocument()
  })

  it("marks the limit as reached when current equals max", () => {
    render(<CharacterCounter currentLength={20} maxLength={20} />)
    const counter = screen.getByText("20/20")
    expect(counter.className).toMatch(/characterCounterLimitReached/)
  })

  it("does not mark the limit reached below the max", () => {
    render(<CharacterCounter currentLength={19} maxLength={20} />)
    const counter = screen.getByText("19/20")
    expect(counter.className).not.toMatch(/characterCounterLimitReached/)
  })

  it("shows remaining characters in countdown mode", () => {
    render(<CharacterCounter currentLength={12} maxLength={20} countdown />)
    expect(screen.getByText("8")).toBeInTheDocument()
  })

  it("marks the limit reached at zero remaining in countdown mode", () => {
    render(<CharacterCounter currentLength={20} maxLength={20} countdown />)
    const counter = screen.getByText("0")
    expect(counter.className).toMatch(/characterCounterLimitReached/)
  })

  it("continues counting into negative numbers when over the limit in countdown mode", () => {
    render(<CharacterCounter currentLength={23} maxLength={20} countdown />)
    const counter = screen.getByText("-3")
    expect(counter.className).toMatch(/characterCounterLimitReached/)
  })
})
