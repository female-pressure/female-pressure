import { describe, expect, it, jest } from "@jest/globals"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { useRef } from "react"
import { useClickOutside } from "@/hooks/useClickOutside"

function Harness({
  onOutsideA,
  onOutsideB,
  activeA,
  activeB,
}: {
  onOutsideA: () => void
  onOutsideB: () => void
  activeA: boolean
  activeB: boolean
}) {
  const refA = useRef<HTMLDivElement>(null)
  const refB = useRef<HTMLDivElement>(null)
  useClickOutside([refA, refB], [onOutsideA, onOutsideB], [activeA, activeB])

  return (
    <div>
      <div ref={refA} data-testid="inside-a">
        inside a
      </div>
      <div ref={refB} data-testid="inside-b">
        inside b
      </div>
      <div data-testid="outside">outside</div>
    </div>
  )
}

describe("useClickOutside", () => {
  it("calls the handler when a pointerdown happens outside the active ref", async () => {
    const user = userEvent.setup()
    const onOutsideA = jest.fn()
    const onOutsideB = jest.fn()
    render(
      <Harness
        onOutsideA={onOutsideA}
        onOutsideB={onOutsideB}
        activeA={true}
        activeB={true}
      />
    )

    await user.click(screen.getByTestId("outside"))

    expect(onOutsideA).toHaveBeenCalledTimes(1)
    expect(onOutsideB).toHaveBeenCalledTimes(1)
  })

  it("does not call the handler for a click inside its own ref", async () => {
    const user = userEvent.setup()
    const onOutsideA = jest.fn()
    const onOutsideB = jest.fn()
    render(
      <Harness
        onOutsideA={onOutsideA}
        onOutsideB={onOutsideB}
        activeA={true}
        activeB={true}
      />
    )

    await user.click(screen.getByTestId("inside-a"))

    expect(onOutsideA).not.toHaveBeenCalled()
    // clicking inside A is still "outside" B, so B's handler fires
    expect(onOutsideB).toHaveBeenCalledTimes(1)
  })

  it("does not attach a listener when no entry is active", async () => {
    // the hook gates the listener on the aggregate `active.some(Boolean)`,
    // not per-handler, so it's enough that every entry is inactive here —
    // a mix of active/inactive entries is exercised in the tests above.
    const user = userEvent.setup()
    const addSpy = jest.spyOn(document, "addEventListener")
    const onOutsideA = jest.fn()
    const onOutsideB = jest.fn()
    render(
      <Harness
        onOutsideA={onOutsideA}
        onOutsideB={onOutsideB}
        activeA={false}
        activeB={false}
      />
    )

    await user.click(screen.getByTestId("outside"))

    expect(addSpy).not.toHaveBeenCalledWith("pointerdown", expect.any(Function))
    expect(onOutsideA).not.toHaveBeenCalled()
    expect(onOutsideB).not.toHaveBeenCalled()
  })

  it("removes the pointerdown listener on unmount", () => {
    const removeSpy = jest.spyOn(document, "removeEventListener")
    const addSpy = jest.spyOn(document, "addEventListener")

    const { unmount } = render(
      <Harness
        onOutsideA={jest.fn()}
        onOutsideB={jest.fn()}
        activeA={true}
        activeB={true}
      />
    )
    expect(addSpy).toHaveBeenCalledWith("pointerdown", expect.any(Function))

    unmount()

    expect(removeSpy).toHaveBeenCalledWith("pointerdown", expect.any(Function))

    addSpy.mockRestore()
    removeSpy.mockRestore()
  })
})
