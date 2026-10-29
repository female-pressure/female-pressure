import { afterEach, describe, expect, it, jest } from "@jest/globals"
import { act, renderHook } from "@testing-library/react"
import { useIsMobile } from "@/hooks/useIsMobile"

function setInnerWidth(width: number) {
  Object.defineProperty(window, "innerWidth", {
    writable: true,
    configurable: true,
    value: width,
  })
}

const originalInnerWidth = window.innerWidth

afterEach(() => {
  setInnerWidth(originalInnerWidth)
})

describe("useIsMobile", () => {
  it("reports mobile when the viewport is below the breakpoint", () => {
    setInnerWidth(600)
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(true)
  })

  it("reports desktop when the viewport is at or above the breakpoint", () => {
    setInnerWidth(1024)
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(false)
  })

  it("updates when the window is resized", () => {
    setInnerWidth(1024)
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(false)

    act(() => {
      setInnerWidth(500)
      window.dispatchEvent(new Event("resize"))
    })
    expect(result.current).toBe(true)
  })

  it("removes the resize listener on unmount", () => {
    const addSpy = jest.spyOn(window, "addEventListener")
    const removeSpy = jest.spyOn(window, "removeEventListener")

    const { unmount } = renderHook(() => useIsMobile())
    expect(addSpy).toHaveBeenCalledWith("resize", expect.any(Function))
    const [, handler] = addSpy.mock.calls.find(([event]) => event === "resize")!

    unmount()

    expect(removeSpy).toHaveBeenCalledWith("resize", handler)

    addSpy.mockRestore()
    removeSpy.mockRestore()
  })
})
