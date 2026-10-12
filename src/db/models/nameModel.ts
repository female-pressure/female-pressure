import { Result, ok, err } from "neverthrow"
import {
  DataBaseError,
  MemberNotFoundError,
  runQuery,
  type Executor,
} from "../db"
import { isoDateFormat } from "@/lib/date"
import {
  displayNameIsAliasError,
  slugBlockedError,
} from "@/lib/validation/errorMessages"

class BlockedUntilError extends Error {
  public blockedUntil: Date

  constructor(blockedUntil: string) {
    super()
    this.blockedUntil = new Date(blockedUntil)
  }

  public get message(): string {
    return slugBlockedError(isoDateFormat(this.blockedUntil))
  }
}

class AliasNameError extends Error {
  constructor() {
    super(displayNameIsAliasError)
  }
}

async function memberExists(
  memberId: string,
  executor?: Executor
): Promise<boolean> {
  const [{ member_exists }] = await runQuery<{ member_exists: boolean }>(
    "SELECT EXISTS (SELECT FROM members WHERE member_id = $1) AS member_exists",
    [memberId],
    executor
  )
  return member_exists
}

async function isMemberAlias(
  memberId: string,
  name: string,
  executor?: Executor
): Promise<boolean> {
  const [{ is_alias }] = await runQuery<{ is_alias: boolean }>(
    `SELECT EXISTS (
       SELECT FROM names
        WHERE member_id = $1
          AND name_type = 'alias'
          AND name = $2::citext
     ) AS is_alias`,
    [memberId, name.trim()],
    executor
  )
  return is_alias
}

async function getSlugPreview(
  memberId: string,
  displayName: string,
  executor?: Executor
): Promise<[string, string | null, number | null]> {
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

  if (await isMemberAlias(memberId, displayName, executor)) {
    return err(new AliasNameError())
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

export {
  AliasNameError,
  BlockedUntilError,
  getSlugPreview,
  isMemberAlias,
  memberExists,
  setDisplayName,
}
