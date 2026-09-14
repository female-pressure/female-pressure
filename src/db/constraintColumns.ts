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
 * constraint, so its columns are read from pg_constraint. A duplicate refused by
 * a unique *index* names that index, which has no pg_constraint row, so both
 * catalogs are read: the four unique indexes on names are partial (they filter
 * on name_type) and cannot be written as constraints at all. That can include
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

  // an expression's entry in indkey is 0 and matches no column, so an
  // expression index contributes only the plain columns it also indexes
  const query = `
       SELECT a.attname
         FROM pg_attribute a
        WHERE a.attrelid = format('%I.%I', $1::text, $2::text)::regclass
          AND a.attnum > 0
          AND (
                a.attnum = ANY (COALESCE(
                  (SELECT k.conkey
                     FROM pg_constraint k
                    WHERE k.conrelid = a.attrelid
                      AND k.conname = $3), '{}'))
             OR a.attnum = ANY (COALESCE(
                  (SELECT i.indkey::int2[]
                     FROM pg_index i
                     JOIN pg_class c
                       ON c.oid = i.indexrelid
                    WHERE i.indrelid = a.attrelid
                      AND c.relname = $3), '{}'))
              )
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
      "could not look up the columns of constraint or index",
      constraint,
      lookupError
    )
    return []
  }
}
