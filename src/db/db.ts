import * as pgpass from "pgpass"
import { Pool, PoolClient } from "pg"
import { logError } from "@/lib/log"

type QueryValues = (
  | (string | string[] | number | number[] | boolean | null)
  | (string | null)[][]
)[]

type Executor = Pool | PoolClient

class DataBaseError extends Error {
  // form fields to outline
  readonly fields?: string[]

  // the columns the database named, so a group holding several kinds of value
  // marks only the refused kind
  readonly columns?: string[]

  // 0-based positions in the array written, mapped to form rows later, so a
  // group marks only that entry
  readonly rows?: number[]

  // the cap that was reached, for the message
  readonly maximum?: number

  // the cause keeps postgres's own text for admin panels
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
 * Thrown when a model returns a failed Result inside a transaction, to roll
 * back at once and carry the errors out.
 */
class RolledBackErrors extends Error {
  readonly errors: Error[]

  constructor(errors: Error[]) {
    super("transaction rolled back")
    this.errors = errors
  }
}

/**
 * The member row is gone, usually deleted while an admin edited it. Callers
 * show their own message.
 */
class MemberNotFoundError extends DataBaseError {
  constructor() {
    super("member not found")
  }
}

// pg's own .pgpass fallback is deprecated (gone in pg@9), hence the password
// function. pgpass matches all four keys: a partial lookup finds no password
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

// without a listener an idle client's error kills the process; pg drops the
// broken client itself
pool.on("error", (error) => {
  logError("unexpected error on idle database client", error)
})

/** The default executor, the pool, autocommits. */
async function runQuery<T>(
  queryText: string,
  queryValues: QueryValues = [],
  executor: Executor = pool
): Promise<T[]> {
  const query = { text: queryText, values: queryValues }
  const queryResult = await executor.query(query)
  return queryResult.rows
}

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
 * Every query that must share the transaction has to run on `client`; one left
 * on the pool runs in a transaction of its own.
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
  Promise.resolve(result.length === 0 ? null : result[0])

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
