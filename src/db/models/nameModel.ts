import { Result, ok, err } from "neverthrow"
import {
  DataBaseError,
  MemberNotFoundError,
  runQuery,
  type Executor,
} from "../db"
import { isoDateFormat } from "@/lib/date"

class BlockedUntilError extends Error {
  public blockedUntil: Date

  constructor(blockedUntil: string) {
    super()
    this.blockedUntil = new Date(blockedUntil)
  }

  public get message(): string {
    const datestring = isoDateFormat(this.blockedUntil)
    return `the change would result in a different profile url. your profile url can't be changed until after ${datestring}.`
  }
}

async function memberExists(
  memberId: string,
  executor?: Executor
): Promise<boolean> {
  const [{ member_exists }] = await runQuery<{ member_exists: boolean }>(
    "SELECT EXISTS (SELECT 1 FROM members WHERE member_id = $1) AS member_exists",
    [memberId],
    executor
  )
  return member_exists
}

async function getSlugPreview(
  memberId: string,
  displayName: string,
  executor?: Executor
): Promise<[string, string | null, number | null]> {
  // slug_preview() raises for a member that no longer exists — e.g. they
  // deleted their profile while an admin was live-previewing a new display
  // name. Return a neutral preview rather than letting it surface as a runtime
  // error; the deletion is reported when the admin actually saves.
  if (!(await memberExists(memberId, executor))) {
    return ["", null, null]
  }

  const query = `
      SELECT slug
           , block_until
           , slug_cnt
        FROM slug_preview($1, $2)
  `
  const result = await runQuery<{
    slug: string
    block_until: string | null
    slug_cnt: number | null
  }>(query, [memberId, displayName], executor)
  return [result[0].slug, result[0].block_until, result[0].slug_cnt]
}

async function setDisplayName(
  memberId: string,
  displayName: string,
  executor?: Executor
): Promise<Result<{ displayName: string; slug: string }, Error>> {
  if (!(await memberExists(memberId, executor))) {
    return err(new MemberNotFoundError())
  }

  const data = [memberId, [displayName]]
  const [slug, blockedUntil] = await getSlugPreview(
    memberId,
    displayName,
    executor
  )

  if (blockedUntil && new Date(blockedUntil) > new Date()) {
    return err(new BlockedUntilError(blockedUntil))
  }

  const updateQuery = `
    CALL update_settings($1::integer, 'names', 'display_name', $2::text[])
  `
  const result = await runQuery<{ code: string; args: string }>(
    updateQuery,
    data,
    executor
  )
  if (!result) {
    return err(new DataBaseError("no result returned from update_settings()"))
  }

  return ok({ slug, displayName })
}

export { BlockedUntilError, getSlugPreview, memberExists, setDisplayName }
