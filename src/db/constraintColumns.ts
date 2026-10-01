import type { DatabaseError } from "pg"

import { runQuery } from "@/db/db"
import { logError } from "@/lib/log"

type TableError = Error &
  Partial<Pick<DatabaseError, "schema" | "table" | "column" | "constraint">>

/**
 * Postgres names the column only for not-null and RAISE … USING COLUMN; other
 * errors name a constraint, or a unique index (no pg_constraint row), so both
 * catalogs are read. May return columns no form shows. Runs on the pool: the
 * caller's transaction is already aborted.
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
