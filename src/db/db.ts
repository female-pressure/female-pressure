import * as pgpass from "pgpass"
import { Pool, PoolClient } from "pg"
import { logError } from "@/lib/log"

type QueryValues = (
  | (string | string[] | number | number[] | boolean | null)
  | (string | null)[][]
)[]

type Executor = Pool | PoolClient

class DataBaseError extends Error {
  // the form fields the error is about, where the caller knows them, so the
  // form can outline them
  readonly fields?: string[]

  // the table columns the database itself named, where it named any, so a
  // group holding several kinds of value can mark the kind that was refused
  // rather than all of them
  readonly columns?: string[]

  // the cause carries postgres's own text where the message is a safe
  // replacement for it, so the admin panels can still show the raw error
  constructor(
    message: string,
    options?: ErrorOptions & { fields?: string[]; columns?: string[] }
  ) {
    super(message, options)
    this.fields = options?.fields
    this.columns = options?.columns
  }
}

/**
 * Thrown inside a transaction when a model reported its failure as a Result
 * rather than throwing. Throwing rolls the transaction back at once, before
 * anything else runs on it, and carries the errors to the caller's catch.
 */
class RolledBackErrors extends Error {
  readonly errors: Error[]

  constructor(errors: Error[]) {
    super("transaction rolled back")
    this.errors = errors
  }
}

/**
 * A write targeted a member row that no longer exists — typically the member
 * deleted their own profile while an admin was editing it. Callers catch this
 * and show a friendly message instead of surfacing the raw db error.
 */
class MemberNotFoundError extends DataBaseError {
  constructor() {
    super("member not found")
  }
}

/**
 * database connection configuration is pulled from environment: PGHOST,
 * PGUSER, PGDATABASE, PGPORT and PGOPTIONS, with the password read from the
 * .pgpass file in the user's home directory.
 *
 * pg can read .pgpass itself, but only as a fallback when no password is
 * given, and that fallback is deprecated and goes away in pg@9. Its
 * replacement is this: a function on the pool, which pg calls when it needs
 * the password.
 *
 * All four keys have to be passed. A .pgpass line is
 * host:port:database:user:password and pgpass compares every one of them, so
 * looking up host and user alone matches nothing and silently yields no
 * password.
 */
const connInfo = {
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT ?? 5432),
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
}

const pool = new Pool({
  password: () =>
    new Promise<string>((resolve, reject) =>
      pgpass(connInfo, (password?: string) =>
        password === undefined
          ? reject(
              new Error(
                `no .pgpass entry for ${connInfo.host}:${connInfo.port}:${connInfo.database}:${connInfo.user}`
              )
            )
          : resolve(password)
      )
    ),
})

/**
 * pg surfaces idle-client failures (the backend closing a connection, an
 * idle-timeout reap, a network blip) as an `error` event on the pool. With no
 * listener attached pg rethrows it as an uncaught exception and the whole
 * process dies. pg removes the broken client itself — we only need to keep the
 * event from going unhandled.
 */
pool.on("error", (error) => {
  logError("unexpected error on idle database client", error)
})

/**
 * Runs query based on parameter array provided. DB Driver requires second
 * argument to be array. Pass a transaction client as `executor` to run inside
 * a transaction; defaults to the pool (its own autocommit transaction).
 * @param {string} queryText query text with substitute parameters
 * @param {array} queryValues array of query parameters
 * @param {Executor} executor pool (default) or a transaction client
 */
async function runQuery<T>(
  queryText: string,
  queryValues: QueryValues = [],
  executor: Executor = pool
): Promise<T[]> {
  const query = { text: queryText, values: queryValues }
  const queryResult = await executor.query(query)
  return queryResult.rows
}

/**
 * Runs the  query. Returns first set in rows array or 0 if no results
 * @param {string} queryText query text with substitute parameters
 * @param {array} queryValues array of query parameters
async function runScalarQuery<T>(
  queryText: string,
  queryValues: (string | number | string[])[] = []
): Promise<T> {
  const query = { text: queryText, values: queryValues }
  const queryResult = await pool.query(query)
  return queryResult.rows[0]
}
*/

/**
 * Runs an update query based on parameter array provided.
 * Returns rowCount of the update result, ie number of rows updated.
 * Pass a transaction client as `executor` to run inside a transaction;
 * defaults to the pool (its own autocommit transaction).
 * @param {string} queryText query text with substitute parameters
 * @param {array} queryValues array of query parameters
 * @param {Executor} executor pool (default) or a transaction client
 * @returns {number | null} number of rows updated
 */
async function runUpdateQuery(
  queryText: string,
  queryValues: QueryValues = [],
  executor: Executor = pool
): Promise<number | null> {
  const query = { text: queryText, values: queryValues }
  const queryResult = await executor.query(query)
  return queryResult.rowCount
}

/**
 * Runs `work` inside a single transaction on one pooled client, then releases
 * it. Commits if `work` resolves, rolls back and rethrows if it throws.
 * Every query that must share the transaction has to run on the passed client
 * — pass it as the `executor` to runQuery / runUpdateQuery, or thread it
 * through any model function used inside `work`. A query left on the pool
 * escapes into its own separate transaction.
 */
async function withTransaction<T>(
  work: (client: PoolClient) => Promise<T>
): Promise<T> {
  const client = await pool.connect()
  try {
    await client.query("BEGIN")
    const result = await work(client)
    await client.query("COMMIT")
    return result
  } catch (error) {
    await client.query("ROLLBACK")
    throw error
  } finally {
    client.release()
  }
}

const fetchOne = <T>(result: T[]): Promise<T | null> =>
  new Promise((resolve) => {
    if (result.length === 0) {
      resolve(null)
    }
    resolve(result[0])
  })

export {
  DataBaseError,
  MemberNotFoundError,
  RolledBackErrors,
  pool,
  fetchOne,
  runQuery,
  runUpdateQuery,
  withTransaction,
}

export type { Executor }
