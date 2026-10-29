import { describe, expect, it } from "@jest/globals"
import { act, renderHook } from "@testing-library/react"
import { useFlash } from "@/hooks/useFlash"

describe("useFlash", () => {
  it("starts with no flash message", () => {
    const { result } = renderHook(() => useFlash())
    expect(result.current.flash).toBeNull()
    expect(result.current.errorMessage).toBeNull()
  })

  it("shows a success message", () => {
    const { result } = renderHook(() => useFlash())
    act(() => result.current.showSuccess("saved"))
    expect(result.current.flash).toEqual({
      message: "saved",
      variant: "success",
    })
    expect(result.current.errorMessage).toBeNull()
  })

  it("shows an error message and exposes it via errorMessage", () => {
    const { result } = renderHook(() => useFlash())
    act(() => result.current.showError("went wrong"))
    expect(result.current.flash).toEqual({
      message: "went wrong",
      variant: "error",
    })
    expect(result.current.errorMessage).toBe("went wrong")
  })

  it("shows a warning message", () => {
    const { result } = renderHook(() => useFlash())
    act(() => result.current.showWarning("careful"))
    expect(result.current.flash).toEqual({
      message: "careful",
      variant: "warning",
    })
  })

  it("shows a notice message", () => {
    const { result } = renderHook(() => useFlash())
    act(() => result.current.showNotice("fyi"))
    expect(result.current.flash).toEqual({ message: "fyi", variant: "notice" })
  })

  it("clears the flash message", () => {
    const { result } = renderHook(() => useFlash())
    act(() => result.current.showError("boom"))
    expect(result.current.flash).not.toBeNull()

    act(() => result.current.clearFlash())
    expect(result.current.flash).toBeNull()
    expect(result.current.errorMessage).toBeNull()
  })

  it("replaces a previous message when a new one is shown", () => {
    const { result } = renderHook(() => useFlash())
    act(() => result.current.showSuccess("first"))
    act(() => result.current.showWarning("second"))
    expect(result.current.flash).toEqual({
      message: "second",
      variant: "warning",
    })
  })
})
