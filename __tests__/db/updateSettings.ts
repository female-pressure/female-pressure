/**
 * @jest-environment node
 */
// pg needs node's TextEncoder, which the default jsdom environment lacks
import { describe, expect, it } from "@jest/globals"
import { DataBaseError } from "@/db/db"
import { forField, isAbortedTransaction } from "@/db/models/updateSettings"

const pgError = (code: string) => Object.assign(new Error("raw"), { code })

describe("forField", () => {
  it("attributes a failed write to the field it wrote", () => {
    const [error] = forField("aliases", [
      new DataBaseError("safe", { cause: pgError("23514") }),
    ])
    expect(error).toBeInstanceOf(DataBaseError)
    expect((error as DataBaseError).fields).toEqual(["aliases"])
    expect(error.message).toBe("safe")
    expect((error.cause as Error).message).toBe("raw")
  })

  // after the first failure in a transaction every later write fails with
  // 25P02. those only repeat the first error and must not outline their fields.
  it("names no field for an aborted transaction", () => {
    const aborted = new DataBaseError("safe", { cause: pgError("25P02") })
    expect(isAbortedTransaction(aborted)).toBe(true)
    const [error] = forField("links", [aborted])
    expect((error as DataBaseError).fields).toBeUndefined()
  })

  it("leaves a successful write alone", () => {
    expect(forField("links", [])).toEqual([])
  })
})
