import type { DatabaseError } from "pg"

import { runQuery } from "@/db/db"
import { logError } from "@/lib/log"

type TableError = Error &
  Partial<Pick<DatabaseError, "schema" | "table" | "column" | "constraint">>

/**
 * Which columns of `table` a postgres error was about, so a form can put the
 * field into its error state. [] when it can't tell.
 *
 * Postgres names the column itself only for a not-null violation and for a
 * trigger's RAISE ... USING COLUMN. A check or unique violation names just the
 * constraint, so its columns are read from pg_constraint. That can include
 * columns no form shows (member_id in a check that also tests the id), so
 * callers keep only their own fields.
 *
 * Runs on the pool, never on a transaction client: by the time a caller has
 * the error, its transaction is aborted or already rolled back.
 */
export async function failedColumns(
  error: unknown,
  table: string
): Promise<string[]> {
  if (!(error instanceof Error)) {
    return []
  }
  const { schema, table: failedTable, column, constraint } = error as TableError
  if (failedTable !== table) {
    return []
  }
  if (column) {
    return [column]
  }
  if (!schema || !constraint) {
    return []
  }

  const query = `
       SELECT a.attname
         FROM pg_constraint k
         JOIN pg_attribute a
           ON a.attrelid = k.conrelid
          AND a.attnum = ANY (k.conkey)
        WHERE k.conrelid = format('%I.%I', $1::text, $2::text)::regclass
          AND k.conname = $3
     ORDER BY a.attnum
  `
  try {
    const rows = await runQuery<{ attname: string }>(query, [
      schema,
      table,
      constraint,
    ])
    return rows.map(({ attname }) => attname)
  } catch (lookupError: unknown) {
    logError(
      "could not look up the columns of constraint",
      constraint,
      lookupError
    )
    return []
  }
}
