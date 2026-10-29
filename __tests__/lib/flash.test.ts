import { afterEach, describe, expect, it } from "@jest/globals"
import {
  clearGlobalFlashMessage,
  getGlobalFlashMessage,
  setGlobalFlashMessage,
} from "@/lib/flash"

describe("global flash message cookie", () => {
  afterEach(() => {
    clearGlobalFlashMessage()
  })

  it("returns undefined when no flash message has been set", () => {
    expect(getGlobalFlashMessage()).toBeUndefined()
  })

  it("stores and retrieves a flash message", () => {
    setGlobalFlashMessage("saved successfully")
    expect(getGlobalFlashMessage()).toBe("saved successfully")
  })

  it("overwrites a previously set message", () => {
    setGlobalFlashMessage("first")
    setGlobalFlashMessage("second")
    expect(getGlobalFlashMessage()).toBe("second")
  })

  it("clears the message", () => {
    setGlobalFlashMessage("temporary")
    clearGlobalFlashMessage()
    expect(getGlobalFlashMessage()).toBeUndefined()
  })
})
