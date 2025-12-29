import { Result, ok, err } from "neverthrow"
import { DataBaseError, runQuery } from "../db"
import { isoDateFormat } from "../../lib/date"

class BlockedUntilError extends Error {
  public blockedUntil: Date

  constructor(blockedUntil: string) {
    super()
    this.blockedUntil = new Date(blockedUntil)
  }

  public get message(): string {
    const datestring = isoDateFormat(this.blockedUntil)
    return `the change would result in a different profile url. your profile url cannot be changed until after ${datestring}`
  }
}

const getSlugPreview = async (
  memberId: string,
  displayName: string
): Promise<[string, string | null]> => {
  const query = "SELECT slug, block_until FROM slug_preview($1, $2)"
  const result = await runQuery<{ slug: string; block_until: string | null }>(
    query,
    [memberId, displayName]
  )
  return [result[0].slug, result[0].block_until]
}

async function setDisplayName(
  memberId: string,
  displayName: string
): Promise<Result<{ displayName: string; slug: string }, Error>> {
  const data = [memberId, [displayName]]
  const [slug, blockedUntil] = await getSlugPreview(memberId, displayName)

  if (blockedUntil && new Date(blockedUntil) > new Date()) {
    return err(new BlockedUntilError(blockedUntil))
  }

  const updateQuery = `
      CALL update_settings($1::integer, 'names', 'display_name', $2::text[])
  `
  const result = await runQuery<{ code: string; args: string }>(
    updateQuery,
    data
  )
  if (!result) {
    return err(new DataBaseError("no result returned from update_settings()"))
  }

  return ok({ slug, displayName })
}

export { BlockedUntilError, getSlugPreview, setDisplayName }
