import pg from "pg"

// the test database, for what the browser can't set up; PG* from the
// environment. made on first use, so a spec file closing it leaves the next
// one in the same worker a fresh pool
let pool: pg.Pool | null = null
const db = () => (pool ??= new pg.Pool())

// the seed's synthetic members move with every dump, so tests find them by email
export async function memberIdByEmail(email: string) {
  const { rows } = await db().query<{ member_id: number }>(
    `SELECT member_id FROM fp_admin.members WHERE email = $1`,
    [email]
  )
  return String(rows[0].member_id)
}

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

// the seed's synthetic applicant as a join request an admin can approve: a
// verified address and a web link; reset, so a retry finds it pending again
export async function prepareApplicant(memberId: string) {
  await withoutTriggers(
    `UPDATE fp_admin.members
        SET member_status = 'applicant', approved = NULL, account_hash = NULL,
            account_until = NULL, email_verified = '2026-01-01 00:00:00+01'
      WHERE member_id = $1`,
    [memberId]
  )
  await db().query(
    `INSERT INTO fp_admin.names (member_id, name_type, rank, web_link)
     SELECT $1, 'link', 1, 'https://example.test/applicant'
      WHERE NOT EXISTS (SELECT FROM fp_admin.names
                         WHERE member_id = $1 AND name_type = 'link')`,
    [memberId]
  )
}

// a verified join request of its own, for a spec that mustn't share the seed's
// applicant with others running at the same time
export async function createApplicant(email: string, lastName: string) {
  const { rows } = await db().query<{ member_id: number }>(
    `INSERT INTO fp_admin.members
            (email_tobe, first_name, last_name, special_gender, gdpr_consent,
             email_verify_hash, member_status)
     VALUES ($1, 'E2e', $2, true, true, 'x', 'applicant')
     RETURNING member_id`,
    [email, lastName]
  )
  const memberId = String(rows[0].member_id)
  await db().query(
    `UPDATE fp_admin.members SET email_verified = current_timestamp
      WHERE member_id = $1`,
    [memberId]
  )
  await db().query(
    `INSERT INTO fp_admin.names (member_id, name_type, rank, web_link)
     VALUES ($1, 'link', 1, 'https://example.test/e2e')`,
    [memberId]
  )
  return memberId
}

// with triggers, so the foreign keys cascade
export const deleteMember = (memberId: string) =>
  db().query(`DELETE FROM fp_admin.members WHERE member_id = $1`, [memberId])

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

export async function getMaximum(type: string, table = "names") {
  const { rows } = await db().query<{ maximum: number }>(
    `SELECT maximum FROM fp_admin.max_catalog
      WHERE table_name = $2 AND type = $1`,
    [type, table]
  )
  return rows[0].maximum
}

export const setMaximum = (type: string, maximum: number, table = "names") =>
  db().query(
    `UPDATE fp_admin.max_catalog SET maximum = $2
      WHERE table_name = $3 AND type = $1`,
    [type, maximum, table]
  )

export async function closeDb() {
  await pool?.end()
  pool = null
}
