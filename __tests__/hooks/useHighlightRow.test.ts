import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from "@jest/globals"
import { act, renderHook } from "@testing-library/react"
import { useHighlightRow } from "@/hooks/useHighlightRow"

// jsdom does not implement requestAnimationFrame/cancelAnimationFrame, so stub
// them deterministically (fire the callback synchronously) rather than relying
// on a browser-only API that isn't part of this test environment.
function mockRaf() {
  let nextId = 1
  const rafSpy = jest
    .spyOn(window, "requestAnimationFrame")
    .mockImplementation((cb: FrameRequestCallback) => {
      cb(0)
      return nextId++
    })
  const cancelSpy = jest
    .spyOn(window, "cancelAnimationFrame")
    .mockImplementation(() => {})
  return { rafSpy, cancelSpy }
}

describe("useHighlightRow", () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
    jest.restoreAllMocks()
  })

  it("starts with no highlighted row", () => {
    const { result } = renderHook(() => useHighlightRow())
    expect(result.current.highlightKey).toBeNull()
    expect(result.current.highlightRowRef.current).toBeNull()
  })

  it("sets the highlight key when requested", () => {
    mockRaf()
    const { result } = renderHook(() => useHighlightRow())
    act(() => result.current.setHighlightKey("row-1"))
    expect(result.current.highlightKey).toBe("row-1")
  })

  it("auto-clears the highlight after the given duration", () => {
    mockRaf()
    const { result } = renderHook(() => useHighlightRow(1000))
    act(() => result.current.setHighlightKey("row-1"))
    expect(result.current.highlightKey).toBe("row-1")

    act(() => jest.advanceTimersByTime(999))
    expect(result.current.highlightKey).toBe("row-1")

    act(() => jest.advanceTimersByTime(1))
    expect(result.current.highlightKey).toBeNull()
  })

  it("uses the default 3000ms duration when none is given", () => {
    mockRaf()
    const { result } = renderHook(() => useHighlightRow())
    act(() => result.current.setHighlightKey("row-1"))

    act(() => jest.advanceTimersByTime(2999))
    expect(result.current.highlightKey).toBe("row-1")

    act(() => jest.advanceTimersByTime(1))
    expect(result.current.highlightKey).toBeNull()
  })

  it("clears the pending timer and animation frame on unmount", () => {
    const { cancelSpy } = mockRaf()
    const clearTimeoutSpy = jest.spyOn(window, "clearTimeout")
    const { result, unmount } = renderHook(() => useHighlightRow())
    act(() => result.current.setHighlightKey("row-1"))

    unmount()

    expect(clearTimeoutSpy).toHaveBeenCalled()
    expect(cancelSpy).toHaveBeenCalled()
  })
})
