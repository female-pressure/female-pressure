import pg from "pg"

// the test database, for what the browser can't set up; PG* from the
// environment
const pool = new pg.Pool()

// the update_members trigger owns the lock columns
async function withoutTriggers(query: string, values: unknown[]) {
  const client = await pool.connect()
  try {
    await client.query("BEGIN")
    await client.query("SET LOCAL session_replication_role = replica")
    await client.query(query, values)
    await client.query("COMMIT")
  } catch (error) {
    await client.query("ROLLBACK")
    throw error
  } finally {
    client.release()
  }
}

export const expireLock = (memberId: string) =>
  withoutTriggers(
    `UPDATE fp_admin.members
        SET locked_until = current_timestamp - interval '1 second'
      WHERE member_id = $1`,
    [memberId]
  )

export const clearLock = (memberId: string) =>
  withoutTriggers(
    `UPDATE fp_admin.members SET admin_id = NULL, locked_until = NULL
      WHERE member_id = $1`,
    [memberId]
  )

export const closeDb = () => pool.end()
