import pg from "pg"

// the test database, for what the browser can't set up; PG* from the
// environment. made on first use, so a spec file closing it leaves the next
// one in the same worker a fresh pool
let pool: pg.Pool | null = null
const db = () => (pool ??= new pg.Pool())

// the update_members trigger owns the lock columns
async function withoutTriggers(query: string, values: unknown[]) {
  const client = await db().connect()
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

export async function addAliases(memberId: string, aliases: string[]) {
  for (const alias of aliases) {
    await db().query(
      `INSERT INTO fp_admin.names (member_id, name_type, rank, name)
       SELECT $1, 'alias', coalesce(max(rank), 0) + 1, $2
         FROM fp_admin.names WHERE member_id = $1 AND name_type = 'alias'`,
      [memberId, alias]
    )
  }
}

export const removeAliases = (memberId: string, aliases: string[]) =>
  db().query(
    `DELETE FROM fp_admin.names
      WHERE member_id = $1 AND name_type = 'alias' AND name = ANY($2::text[])`,
    [memberId, aliases]
  )

export async function getMaximum(nameType: string) {
  const { rows } = await db().query<{ maximum: number }>(
    `SELECT maximum FROM fp_admin.max_catalog
      WHERE table_name = 'names' AND type = $1`,
    [nameType]
  )
  return rows[0].maximum
}

export const setMaximum = (nameType: string, maximum: number) =>
  db().query(
    `UPDATE fp_admin.max_catalog SET maximum = $2
      WHERE table_name = 'names' AND type = $1`,
    [nameType, maximum]
  )

export async function closeDb() {
  await pool?.end()
  pool = null
}
