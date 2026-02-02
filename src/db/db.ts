import { Pool } from "pg"

type QueryValues = (
  | (string | string[] | number | number[] | null)
  | (string | null)[][]
)[]

class DataBaseError extends Error {
  constructor(message: string) {
    super(message)
  }
}

/**
 * database connection configuration is pulled from environment.
 * PGHOST, PGUSER, PGDATABASE, PGOPTIONS and the password from
 * the .pgpass file in the users home directory.
 * pg will automagically grab and digest them and set up the
 * database connection accordingly.
 */
const pool = new Pool()

/**
 * Runs query based on parameter array provided. DB Driver requires second
 * argument to be array.
 * @param {string} queryText query text with substitute parameters
 * @param {array} queryValues array of query parameters
 */
async function runQuery<T>(
  queryText: string,
  queryValues: QueryValues = []
): Promise<T[]> {
  const query = { text: queryText, values: queryValues }
  const queryResult = await pool.query(query)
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
 * Returns rowCount of the update result, ie number of rows updated
 * @param {string} queryText query text with substitute parameters
 * @param {number} number of updated rows
 */
async function runUpdateQuery(
  queryText: string,
  queryValues: QueryValues = []
): Promise<number | null> {
  const query = { text: queryText, values: queryValues }
  const queryResult = await pool.query(query)
  return queryResult.rowCount
}

const fetchOne = <T>(result: T[]): Promise<T | null> =>
  new Promise((resolve) => {
    if (result.length === 0) {
      resolve(null)
    }
    resolve(result[0])
  })

export { DataBaseError, pool, fetchOne, runQuery, runUpdateQuery }
