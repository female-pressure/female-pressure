import * as pgpass from "pgpass"
import { Pool, PoolClient } from "pg"
import { logError } from "@/lib/log"

type QueryValues = (
  | (string | string[] | number | number[] | boolean | null)
  | (string | null)[][]
)[]

type Executor = Pool | PoolClient

class DataBaseError extends Error {
  // the form fields the error is about, so the form can outline them
  readonly fields?: string[]

  // the columns the database named, so a group holding several kinds of value
  // marks the refused kind rather than all of them
  readonly columns?: string[]

  // the rows the error is about, 0-based: positions in the array written until
  // forField turns them into rows of the form, so a group marks that one entry
  readonly rows?: number[]

  // the cap a max_watch raise names, so the form can say which maximum was
  // reached
  readonly maximum?: number

  // the cause carries postgres's own text, so admin panels can show it
  constructor(
    message: string,
    options?: ErrorOptions & {
      fields?: string[]
      columns?: string[]
      rows?: number[]
      maximum?: number
    }
  ) {
    super(message, options)
    this.fields = options?.fields
    this.columns = options?.columns
    this.rows = options?.rows
    this.maximum = options?.maximum
  }
}

/**
 * Thrown inside a transaction when a model reported failure as a Result rather
 * than throwing: this rolls back at once and carries the errors to the caller.
 */
class RolledBackErrors extends Error {
  readonly errors: Error[]

  constructor(errors: Error[]) {
    super("transaction rolled back")
    this.errors = errors
  }
}

/**
 * A write hit a member row that no longer exists — usually the member deleted
 * her profile while an admin was editing it. Callers show their own message.
 */
class MemberNotFoundError extends DataBaseError {
  constructor() {
    super("member not found")
  }
}

/**
 * Connection settings come from PGHOST, PGUSER, PGDATABASE, PGPORT and
 * PGOPTIONS, the password from ~/.pgpass. pg's own .pgpass fallback is
 * deprecated and goes in pg@9; its replacement is the password function below.
 *
 * All four keys have to be passed: a .pgpass line is
 * host:port:database:user:password and pgpass compares every one of them, so a
 * partial lookup silently yields no password.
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
 * pg reports idle-client failures as an `error` event on the pool; with no
 * listener it rethrows and the process dies. pg removes the broken client
 * itself, this only keeps the event handled.
 */
pool.on("error", (error) => {
  logError("unexpected error on idle database client", error)
})

/**
 * Pass a transaction client as `executor` to run inside a transaction;
 * defaults to the pool, which autocommits.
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
 * Returns the number of rows updated. `executor` as above.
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
 * Runs `work` on one pooled client: commit if it resolves, rollback if it
 * throws. Every query that must share the transaction has to run on that
 * client — as `executor`, or threaded through the model function. A query left
 * on the pool escapes into a transaction of its own.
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
