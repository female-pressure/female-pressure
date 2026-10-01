import type { PoolClient } from "pg"

import { runQuery, runUpdateQuery, withTransaction } from "../db"

interface PronounsWithCount {
  pronouns: string
  rank: number
  member_count: number
}

const getPronouns = async (): Promise<string[]> => {
  const query = `
SELECT pronouns
  FROM pronouns_catalog
  ORDER BY rank
  `

  const result = await runQuery<{ pronouns: string }>(query)
  return result.map((r) => r.pronouns)
}

const getPronounsWithCounts = async (): Promise<PronounsWithCount[]> => {
  const query = `
SELECT p.pronouns, p.rank, COUNT(m.member_id)::int AS member_count
  FROM pronouns_catalog p
  LEFT JOIN members m ON m.pronouns = p.pronouns
  GROUP BY p.pronouns, p.rank
  ORDER BY p.rank
  `

  return await runQuery(query)
}

const pronounsSetExists = async (pronouns: string): Promise<boolean> => {
  const rows = await runQuery<{ exists: boolean }>(
    `SELECT EXISTS (SELECT FROM pronouns_catalog WHERE pronouns = $1) AS exists`,
    [pronouns]
  )
  return rows[0]?.exists ?? false
}

// no rank given: the smallserial default appends the new set at the end
const insertPronounsSet = async (pronouns: string): Promise<void> => {
  await runUpdateQuery(`INSERT INTO pronouns_catalog (pronouns) VALUES ($1)`, [
    pronouns,
  ])
}

const pronounsSetMemberCount = async (pronouns: string): Promise<number> => {
  const rows = await runQuery<{ count: number }>(
    `SELECT COUNT(member_id)::int AS count FROM members WHERE pronouns = $1`,
    [pronouns]
  )
  return rows[0]?.count ?? 0
}

const deletePronounsSet = async (pronouns: string): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `DELETE FROM pronouns_catalog WHERE pronouns = $1`,
    [pronouns]
  )
  return rowCount === 1
}

/**
 * rank is UNIQUE and not deferrable, so one pass would collide with old ranks:
 * shift into a free band first. The sequence is then reset so the next default
 * rank cannot land on an existing one.
 */
const renumber = async (
  client: PoolClient,
  ordered: string[]
): Promise<void> => {
  const rows = await runQuery<{ max: number; total: number }>(
    `
SELECT COALESCE(MAX(rank), 0)::int AS max, COUNT(pronouns)::int AS total
  FROM pronouns_catalog
    `,
    [],
    client
  )

  const total = rows[0]?.total ?? 0
  if (total !== ordered.length) {
    throw new Error("the pronouns catalog changed, please reload the page")
  }

  const offset = (rows[0]?.max ?? 0) + ordered.length * 10
  await runUpdateQuery(
    `UPDATE pronouns_catalog SET rank = (rank + $1)::smallint`,
    [offset],
    client
  )

  const rowCount = await runUpdateQuery(
    `
UPDATE pronouns_catalog p
   SET rank = (o.ord * 10)::smallint
  FROM unnest($1::varchar[]) WITH ORDINALITY AS o(pronouns, ord)
 WHERE p.pronouns = o.pronouns
    `,
    [ordered],
    client
  )

  if (rowCount !== ordered.length) {
    throw new Error("the pronouns catalog changed, please reload the page")
  }

  await runQuery(
    `
SELECT setval(pg_get_serial_sequence('pronouns_catalog', 'rank'),
              (SELECT MAX(rank) FROM pronouns_catalog))
    `,
    [],
    client
  )
}

const updatePronounsOrder = async (ordered: string[]): Promise<void> => {
  await withTransaction(async (client) => {
    await renumber(client, ordered)
  })
}

/**
 * Undoes a delete. The old rank is not reused: a reorder since may have given
 * it to another set, so `ordered` places the set by its neighbours.
 */
const restorePronounsSet = async (
  pronouns: string,
  ordered: string[]
): Promise<void> => {
  await withTransaction(async (client) => {
    await runUpdateQuery(
      `INSERT INTO pronouns_catalog (pronouns) VALUES ($1)`,
      [pronouns],
      client
    )
    await renumber(client, ordered)
  })
}

export {
  getPronouns,
  getPronounsWithCounts,
  pronounsSetExists,
  insertPronounsSet,
  pronounsSetMemberCount,
  deletePronounsSet,
  updatePronounsOrder,
  restorePronounsSet,
}

export type { PronounsWithCount }
