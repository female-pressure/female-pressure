import { afterEach, describe, expect, it, jest } from "@jest/globals"
import { act, render, screen } from "@testing-library/react"
import { useJoinButtonPosition } from "@/hooks/useJoinButtonPosition"

function Harness() {
  const { ref, joinButtonPosition } = useJoinButtonPosition()
  return (
    <div>
      <div ref={ref} data-testid="anchor" />
      <div data-testid="position">{JSON.stringify(joinButtonPosition)}</div>
    </div>
  )
}

function mockRect(left: number, width: number) {
  return jest
    .spyOn(Element.prototype, "getBoundingClientRect")
    .mockReturnValue({
      left,
      width,
      top: 0,
      height: 0,
      right: left + width,
      bottom: 0,
      x: left,
      y: 0,
      toJSON: () => ({}),
    })
}

afterEach(() => {
  jest.restoreAllMocks()
})

describe("useJoinButtonPosition", () => {
  it("computes the position from the anchor element on mount", () => {
    mockRect(100, 80)
    render(<Harness />)

    // centerX = left + width / 2 = 140; left = centerX - 40 (JoinButton radius)
    expect(screen.getByTestId("position").textContent).toBe(
      JSON.stringify({ left: 100, width: 80 })
    )
  })

  it("recomputes the position on window resize", () => {
    const rectSpy = mockRect(100, 80)
    render(<Harness />)
    expect(screen.getByTestId("position").textContent).toBe(
      JSON.stringify({ left: 100, width: 80 })
    )

    rectSpy.mockReturnValue({
      left: 200,
      width: 40,
      top: 0,
      height: 0,
      right: 240,
      bottom: 0,
      x: 200,
      y: 0,
      toJSON: () => ({}),
    })
    act(() => window.dispatchEvent(new Event("resize")))

    // centerX = 220; left = 180
    expect(screen.getByTestId("position").textContent).toBe(
      JSON.stringify({ left: 180, width: 40 })
    )
  })

  it("removes the resize listener on unmount", () => {
    mockRect(0, 0)
    const addSpy = jest.spyOn(window, "addEventListener")
    const removeSpy = jest.spyOn(window, "removeEventListener")

    const { unmount } = render(<Harness />)
    expect(addSpy).toHaveBeenCalledWith("resize", expect.any(Function))
    const [, handler] = addSpy.mock.calls.find(([event]) => event === "resize")!

    unmount()

    expect(removeSpy).toHaveBeenCalledWith("resize", handler)
  })
})
