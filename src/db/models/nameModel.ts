import { Result, ok, err } from "neverthrow"

import { DataBaseError, runQuery } from "../db"

class BlockedUntilError extends Error {
  public static code = "block_until"
  public blockedUntil: Date

  constructor(blockedUntil: string) {
    super()
    this.blockedUntil = new Date(blockedUntil)
  }

  public get message(): string {
    const datestring = this.blockedUntil.toDateString()
    return `the change would result in a different profile url. your profile url cannot be changed until ${datestring}.`
  }
}

async function getSlug(memberId: string): Promise<{ slug: string }> {
  const query = `
    SELECT slug
      FROM members
     WHERE member_id = $1
  `
  const result = await runQuery<{ slug: string }>(query, [memberId])
  return result[0]
}

async function setDisplayName(
  memberId: string,
  displayName: string
): Promise<Result<{ displayName: string; slug: string }, Error>> {
  const updateQuery = `
      SELECT update_settings($1::integer, 'names', 'display_name', $2::text[])
  `
  const data = [memberId, [displayName]]
  const result = await runQuery<{ update_settings: string }>(updateQuery, data)
  if (!result) {
    return err(new DataBaseError("no result returned from update_settings()"))
  }

  // returns [ { update_settings: '(block_until,,"2026-05-13 12:12:24+00",)' } ]
  const [code, , args] = result[0].update_settings.slice(1, -1).split(",")
  if (code === BlockedUntilError.code) {
    return err(new BlockedUntilError(args))
  }

  const { slug } = await getSlug(memberId)
  return ok({ slug, displayName })
}

export { BlockedUntilError, setDisplayName }
