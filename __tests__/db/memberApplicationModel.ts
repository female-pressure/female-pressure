/**
 * @jest-environment node
 */
// pg needs node's TextEncoder, which the default jsdom environment lacks
import { afterAll, describe, expect, it, jest } from "@jest/globals"
import { DataBaseError, RolledBackErrors } from "@/db/db"
import { applicationErrors } from "@/db/models/memberApplicationModel"

// what the join form gets after the rollback
describe("applicationErrors", () => {
  // genericDatabaseError logs through console.error
  const errorLog = jest.spyOn(console, "error").mockImplementation(() => {})
  afterAll(() => {
    errorLog.mockRestore()
  })

  const refusedColumn = (column: string) =>
    Object.assign(new Error("raw"), {
      code: "P0001",
      table: "members",
      column,
    })

  it("keeps the refused web link and drops the aborted writes behind it", async () => {
    const refused = new DataBaseError("safe", { fields: ["website"] })
    const aborted = new DataBaseError("safe", {
      cause: Object.assign(new Error("raw"), { code: "25P02" }),
    })
    expect(
      await applicationErrors(new RolledBackErrors([refused, aborted]))
    ).toEqual([refused])
  })

  // the members columns carry database names; the join form has its own
  it("outlines the join field of the column postgres named", async () => {
    const [error] = await applicationErrors(refusedColumn("email_tobe"))
    expect(error.message).toMatch(
      /^your changes could not be saved because of an unexpected error \[code /
    )
    expect((error as DataBaseError).fields).toEqual(["email"])
    expect(
      (
        (
          await applicationErrors(refusedColumn("display_name_tobe"))
        )[0] as DataBaseError
      ).fields
    ).toEqual(["artistName"])
  })

  it("outlines nothing for a column the join form does not show", async () => {
    const [error] = await applicationErrors(refusedColumn("member_status"))
    expect(error.message).toMatch(
      /^your changes could not be saved because of an unexpected error \[code /
    )
    expect((error as DataBaseError).fields).toBeUndefined()
  })
})
