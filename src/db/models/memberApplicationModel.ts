import type { PoolClient } from "pg"
import { joinFormSchema } from "@/lib/validation/schemas"
import { z } from "zod"
import { pool } from "../db"

/*
 * https://node-postgres.com/features/transactions
 *
 * You must use the same client instance for all statements within a
 * transaction. PostgreSQL isolates a transaction to individual clients. This
 * means if you initialize or use transactions with the pool.query method you
 * will have problems. Do not use transactions with the pool.query method.
 */

type MemberApplication = z.infer<typeof joinFormSchema>

type MemberId = string

async function createMemberApplication(
  data: MemberApplication,
  emailVerificationToken: string
): Promise<MemberId | null> {
  const client = await pool.connect()
  try {
    await client.query("BEGIN")
    const memberId = await createMemberRecord(
      client,
      data,
      emailVerificationToken
    )
    await setPrimaryWeblink(client, memberId, data.website)
    if (data.artistName) {
      await setDisplayName(client, memberId, data.artistName)
    }
    await client.query("COMMIT")
    return memberId
  } catch (e) {
    await client.query("ROLLBACK")
    // eslint-disable-next-line no-console
    console.error(e)
    return null
  } finally {
    client.release()
  }
}

async function setPrimaryWeblink(
  client: PoolClient,
  memberId: MemberId,
  url: string
) {
  const query = `
      INSERT INTO names (
          member_id
        , web_link
        , name_type
        , rank
      )
      VALUES (
          $1
        , $2
        , 'link'
        , 1
      )
  `
  await client.query(query, [memberId, url])
}

async function setDisplayName(
  client: PoolClient,
  memberId: MemberId,
  artistName: string
) {
  const query = `
      INSERT INTO names (
          member_id
        , name
        , name_type
        , rank
      )
      VALUES (
          $1
        , $2
        , 'display_name'
        , 1
      )
  `
  await client.query(query, [memberId, artistName])
}

async function createMemberRecord(
  client: PoolClient,
  data: MemberApplication,
  emailVerificationToken: string
) {
  const verificationValidMinutes = 60
  const {
    email,
    first_name,
    last_name,
    joinMotive,
    gdprConsent,
    genderQuestion,
    genderDetail,
    mailingList,
  } = data

  const queryString = `
    INSERT INTO members (
          email_tobe
        , first_name
        , last_name
        , join_motive
        , gender_explain
        , special_gender
        , gdpr_consent
        , subscribe_ml
        , email_verify_hash
        , email_verify_until
        , member_status
      )
      VALUES (
          $1
        , $2
        , $3
        , NULLIF($4, '')
        , NULLIF($5, '')
        , $6
        , $7
        , $8
        , crypt($9, gen_salt('bf'))
        , current_timestamp + ($10 * interval '1 minute')
        , 'applicant'
      )
      RETURNING member_id
  `
  const result = await client.query(queryString, [
    email,
    first_name,
    last_name,
    joinMotive,
    genderDetail,
    genderQuestion === "yes",
    gdprConsent,
    mailingList,
    emailVerificationToken,
    verificationValidMinutes.toString(),
  ])
  return result.rows[0].member_id
}

export { createMemberApplication }
