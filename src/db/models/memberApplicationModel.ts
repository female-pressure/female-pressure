import type { PoolClient } from "pg"
import type { Disclosure, Member } from "@/interfaces/models/members"
import type {
  JoinRequest,
  PendingAccount,
} from "@/interfaces/models/memberApplication"
import type { MailingListRequest } from "@/interfaces/models/mailingListRequest"

import { Result, err } from "neverthrow"
import { z } from "zod"
import { createAccountSchema, joinFormSchema } from "@/lib/validation/schemas"
import { pool, fetchOne, runQuery } from "../db"
import { setupMemberProfile, MINUTES_LOCKED } from "./memberModel"

/*
 * https://node-postgres.com/features/transactions
 *
 * You must use the same client instance for all statements within a
 * transaction. PostgreSQL isolates a transaction to individual clients. This
 * means if you initialize or use transactions with the pool.query method you
 * will have problems. Do not use transactions with the pool.query method.
 */

const VALID_MINUTES_EMAIL_VERIFICATION = 60
const VALID_DAYS_ACCOUNT = 7

type MemberApplication = z.infer<typeof joinFormSchema>
type CreateAccountData = z.infer<typeof createAccountSchema>

type MemberId = string

async function approveMemberApplication(
  memberId: MemberId,
  accountToken: string
) {
  const query = `
      UPDATE members
         SET account_hash = $2
           , account_until = current_timestamp +  interval '${VALID_DAYS_ACCOUNT} day'
           , member_status = 'approved'
       WHERE member_id = $1
             AND member_status = 'applicant'
             AND email_verified IS NOT NULL
   RETURNING email
  `
  const result = await runQuery<{ email: string }>(query, [
    memberId,
    accountToken,
  ])
  return result ? result[0] : null
}

async function checkAccountHash(token: string): Promise<{
  email: string
  expired: boolean
  first_name: string
  last_name: string
  display_name: string
  workfields: string[]
  disclose: Omit<Disclosure, "phone" | "pronouns" | "blurb">
} | null> {
  const query = `
      SELECT m.email
           , m.account_until - current_timestamp < interval '0 seconds' AS expired
           , first_name
           , last_name
           , COALESCE(n.name, '') AS display_name
           , wf.workfields
           , JSON_BUILD_OBJECT(
              'email', m.disclose_email,
              'firstName', m.disclose_first_name,
              'lastName', m.disclose_last_name,
              'nickname', m.disclose_nickname
         ) AS disclose
        FROM members m
   LEFT JOIN names n ON n.member_id = m.member_id
             AND n.name_type = 'display_name'
 LEFT JOIN (
              SELECT c.member_id
                   , ARRAY_AGG(
                      f.name::text ORDER BY c.rank DESC,
                      f.name::text
                   ) AS workfields
                FROM fieldsgenres_conn c
                JOIN fieldsgenres_v f ON f.name = c.name
               WHERE f.path[1] = 'work field'
            GROUP BY c.member_id
           ) wf
           ON wf.member_id = m.member_id
       WHERE account_hash = $1
             AND member_status = 'approved'
             AND email_verified IS NOT NULL
      `
  return fetchOne(await runQuery(query, [token]))
}

/*
 * Create the initial member record with the required link, work field and the – at this
 * stage – optional display_name
 */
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
    await setWorkFields(client, memberId, data.workfields)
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

async function createAccount(
  data: CreateAccountData
): Promise<Result<Member, Error[]>> {
  const { token, ...memberData } = data
  const query = `
     SELECT member_id
       FROM members m
      WHERE account_hash = $1
            AND member_status = 'approved'
            AND email_verified IS NOT NULL
  `
  const queryResult = await runQuery<{
    member_id: MemberId
  }>(query, [token])

  const result = await fetchOne(queryResult)
  if (result === null || result.member_id === null) {
    return err([new Error("member not found by account_hash")])
  }

  return await setupMemberProfile(result.member_id, memberData)
}

async function setPrimaryWeblink(
  client: PoolClient,
  memberId: MemberId,
  url: string
) {
  await client.query(
    `CALL update_settings($1::integer, 'names', 'link', $2::text[])`,
    [memberId, [url]]
  )
}

async function setDisplayName(
  client: PoolClient,
  memberId: MemberId,
  artistName: string
) {
  await client.query(
    `CALL update_settings($1::integer, 'names', 'display_name', $2::text[])`,
    [memberId, [artistName]]
  )
}

async function setWorkFields(
  client: PoolClient,
  memberId: MemberId,
  workfields: string[]
) {
  await client.query(
    `CALL update_settings($1::integer, 'fieldsgenres_conn', 'work field', $2::text[])`,
    [memberId, workfields]
  )
}

async function createMemberRecord(
  client: PoolClient,
  data: MemberApplication,
  emailVerificationToken: string
) {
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
    VALID_MINUTES_EMAIL_VERIFICATION.toString(),
  ])
  return result.rows[0].member_id
}

async function fetchJoinRequests(): Promise<JoinRequest[]> {
  const queryString = `
      WITH web_link_name AS (
            SELECT web_link
                 , member_id
             FROM names
            WHERE name_type = 'link'
           ),
           artist_name_name AS (
            SELECT name
                 , member_id
             FROM names
            WHERE name_type = 'display_name'
           ),
           admin_name AS (
             SELECT name
                  , member_id
               FROM names
              WHERE name_type = 'display_name'
           )
    SELECT m.member_id
         , email
         , created
         , first_name
         , last_name
         , email
         , email_verified
         , special_gender
         , gender_explain
         , join_motive
         , wln.web_link
         , ann.name AS artist_name
         , wf.workfields
         , m.comment
         , an.name AS locked_by
         , extract(
             epoch from (m.locked + interval '${MINUTES_LOCKED} minutes') - current_timestamp
           ) AS seconds_locked
      FROM members m
      JOIN web_link_name wln
           ON m.member_id = wln.member_id
 LEFT JOIN artist_name_name ann
           ON m.member_id = ann.member_id
 LEFT JOIN admin_name an
           ON m.admin_id = an.member_id
             AND m.locked IS NOT NULL
             AND m.locked > current_timestamp - interval '${MINUTES_LOCKED} minutes'
 LEFT JOIN (
          SELECT c.member_id
               , array_agg(f.name::text ORDER BY c.rank DESC, f.name::text) AS workfields
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
           WHERE f.path[1] = 'work field'
        GROUP BY c.member_id
           ) wf
           ON wf.member_id = m.member_id
     WHERE member_status = 'applicant'
  ORDER BY created DESC
  `
  return await runQuery(queryString)
}

async function fetchPendingAccounts(): Promise<PendingAccount[]> {
  const queryString = `
      WITH web_link_name AS (
            SELECT web_link
                 , member_id
             FROM names
            WHERE name_type = 'link'
           ),
           artist_name_name AS (
            SELECT name
                 , member_id
             FROM names
            WHERE name_type = 'display_name'
           ),
           admin_name AS (
             SELECT name
                  , member_id
               FROM names
              WHERE name_type = 'display_name'
           )
    SELECT m.member_id
         , m.created
         , l.ts AS approved
         , m.first_name
         , m.last_name
         , ann.name AS artist_name
         , m.email
         , wln.web_link
         , wf.workfields
         , m.join_motive
         , m.gender_explain
         , m.comment
         , an.name AS approved_by
      FROM members m
 LEFT JOIN web_link_name wln
           ON m.member_id = wln.member_id
 LEFT JOIN artist_name_name ann
           ON m.member_id = ann.member_id
 LEFT JOIN log l
           ON l.member_id = m.member_id
          AND l.action = 'admin approved applicant'
 LEFT JOIN admin_name an
           ON an.member_id = l.admin_id
 LEFT JOIN (
          SELECT c.member_id
               , array_agg(f.name::text ORDER BY c.rank DESC, f.name::text) AS workfields
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
           WHERE f.path[1] = 'work field'
        GROUP BY c.member_id
           ) wf
           ON wf.member_id = m.member_id
    WHERE m.member_status = 'approved'
  ORDER BY l.ts DESC NULLS LAST, m.created DESC
  `
  return await runQuery<PendingAccount>(queryString)
}

async function fetchPendingMailingListRequests(): Promise<
  MailingListRequest[]
> {
  const queryString = `
      SELECT ml.request
           , ml.member_id
           , COALESCE(m.nickname, m.first_name) AS greeting_name
           , dn.name AS display_name
           , m.slug AS profile_slug
           , m.email AS email_address
           , ml.done
        FROM ml_requests ml
        JOIN members m
          ON m.member_id = ml.member_id
   LEFT JOIN names dn
          ON dn.member_id = m.member_id
         AND dn.name_type = 'display_name'::name_type
       WHERE ml.done IS NULL
    ORDER BY ml.request DESC
  `
  return await runQuery<MailingListRequest>(queryString)
}

async function fetchCompletedMailingListRequests(): Promise<
  MailingListRequest[]
> {
  const queryString = `
      SELECT ml.request
           , ml.member_id
           , COALESCE(m.nickname, m.first_name) AS greeting_name
           , dn.name AS display_name
           , m.slug AS profile_slug
           , m.email AS email_address
           , ml.done
        FROM ml_requests ml
        JOIN members m
          ON m.member_id = ml.member_id
   LEFT JOIN names dn
          ON dn.member_id = m.member_id
         AND dn.name_type = 'display_name'::name_type
       WHERE ml.done IS NOT NULL
    ORDER BY ml.done DESC
  `
  return await runQuery<MailingListRequest>(queryString)
}

async function deleteJoinRequest(memberId: string) {
  const query = `
    DELETE FROM members
          WHERE member_id = $1
            AND member_status = 'applicant'
      RETURNING member_id
  `
  const deletedRows = await runQuery<{ member_id: string }>(query, [memberId])
  return deletedRows.length > 0
}

async function completeMailingListRequest(memberId: string) {
  const query = `
    UPDATE ml_requests ml
       SET done = current_timestamp
         , done_email = m.email
      FROM members m
     WHERE ml.member_id = m.member_id
       AND ml.member_id = $1
       AND ml.done IS NULL
 RETURNING ml.member_id
  `
  const updatedRows = await runQuery<{ member_id: string }>(query, [memberId])
  return updatedRows.length > 0
}

export {
  approveMemberApplication,
  createAccount,
  createMemberApplication,
  checkAccountHash,
  completeMailingListRequest,
  deleteJoinRequest,
  fetchCompletedMailingListRequests,
  fetchPendingMailingListRequests,
  fetchPendingAccounts,
  fetchJoinRequests,
}
